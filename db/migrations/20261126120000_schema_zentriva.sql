-- =============================================================================
-- Zentriva Music — schéma cible (PostgreSQL / Supabase)
--
-- ÉTAT : NON APPLIQUÉ. Brouillon à relire avant la phase 2.
-- Aucun projet Supabase n'est encore dédié à Zentriva.
--
-- Principes :
--   * RLS activée partout ; les écritures sensibles (commandes, paiements,
--     droits d'accès, classements) passent uniquement par le serveur avec la
--     clé service_role, jamais par le navigateur.
--   * Un droit d'accès n'est créé qu'après vérification du paiement auprès du
--     prestataire, côté serveur. Jamais sur la seule foi d'un retour navigateur.
--   * Les fichiers audio vivent dans un bucket PRIVÉ ; seul le chemin est
--     stocké ici. La lecture passe par des URL signées de courte durée.
--   * Les tables marketplace et Awards existent mais restent inactives
--     (table `parametres`).
-- =============================================================================

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- Paramètres globaux (interrupteurs des fonctionnalités)
-- -----------------------------------------------------------------------------
create table parametres (
  cle text primary key,
  valeur jsonb not null,
  mis_a_jour_le timestamptz not null default now()
);
insert into parametres (cle, valeur) values
  ('paiements_actifs', 'false'),
  ('marketplace_active', 'false'),
  ('awards_actifs', 'false'),
  ('appareils_max', '3');

-- -----------------------------------------------------------------------------
-- Profils et rôles
-- -----------------------------------------------------------------------------
create type role_utilisateur as enum ('client', 'artiste', 'editeur', 'admin');

create table profils (
  id uuid primary key references auth.users (id) on delete cascade,
  nom_affiche text,
  role role_utilisateur not null default 'client',
  pays text,
  cree_le timestamptz not null default now()
);

create or replace function est_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profils where id = auth.uid() and role = 'admin');
$$;

-- -----------------------------------------------------------------------------
-- Catalogue
-- -----------------------------------------------------------------------------
create type statut_verification as enum ('en_attente', 'verifie', 'refuse');
create type statut_publication as enum ('brouillon', 'en_revue', 'publie', 'retire');

create table genres (
  slug text primary key,
  nom text not null,
  description text
);

create table artistes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  nom text not null,
  pays text,
  biographie text,
  label text not null default 'KISI PRODUCTION',
  -- Compte propriétaire (marketplace). NULL = géré par KISI PRODUCTION.
  compte_id uuid references profils (id),
  verification statut_verification not null default 'verifie',
  cree_le timestamptz not null default now()
);

create table albums (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  titre text not null,
  artiste_id uuid not null references artistes (id),
  genre_slug text references genres (slug),
  description text,
  date_publication date not null,
  prix_centimes integer not null check (prix_centimes >= 0),
  devise char(3) not null default 'EUR',
  pochette_chemin text,              -- bucket public "pochettes"
  licence text not null default 'personnelle-standard',
  statut statut_publication not null default 'brouillon',
  cree_le timestamptz not null default now()
);

create table pistes (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  titre text not null,
  artiste_id uuid not null references artistes (id),
  album_id uuid references albums (id),
  numero smallint,
  genre_slug text references genres (slug),
  description text,
  date_publication date not null,
  duree_secondes integer not null check (duree_secondes > 0),
  prix_centimes integer not null check (prix_centimes >= 0),
  devise char(3) not null default 'EUR',
  est_single boolean not null default false,
  pochette_chemin text,
  -- Bucket PRIVÉ "audio" : jamais exposé, lu via URL signée courte.
  fichier_original_chemin text,
  extrait_chemin text,               -- extrait de 30 s, bucket privé aussi
  licence text not null default 'personnelle-standard',
  statut statut_publication not null default 'brouillon',
  cree_le timestamptz not null default now(),
  unique (album_id, numero)
);

-- -----------------------------------------------------------------------------
-- Commandes et paiements
-- -----------------------------------------------------------------------------
create type statut_commande as enum ('en_attente', 'payee', 'annulee', 'remboursee', 'frauduleuse');
create type statut_paiement as enum ('initie', 'verifie', 'echoue', 'rembourse', 'conteste');
create type type_produit as enum ('album', 'piste');

create table commandes (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references profils (id),
  statut statut_commande not null default 'en_attente',
  total_centimes integer not null check (total_centimes >= 0),  -- calculé par le serveur
  devise char(3) not null default 'EUR',
  cree_le timestamptz not null default now(),
  payee_le timestamptz
);

create table lignes_commande (
  id uuid primary key default gen_random_uuid(),
  commande_id uuid not null references commandes (id) on delete cascade,
  type type_produit not null,
  album_id uuid references albums (id),
  piste_id uuid references pistes (id),
  prix_centimes integer not null,     -- prix figé au moment de la commande
  check ((type = 'album' and album_id is not null and piste_id is null)
      or (type = 'piste' and piste_id is not null and album_id is null))
);

create table paiements (
  id uuid primary key default gen_random_uuid(),
  commande_id uuid not null references commandes (id),
  prestataire text not null,           -- à choisir et valider (phase 3)
  reference_prestataire text not null,
  statut statut_paiement not null default 'initie',
  montant_centimes integer not null,
  devise char(3) not null default 'EUR',
  verifie_le timestamptz,              -- rempli seulement après vérification serveur
  donnees_brutes jsonb,                -- réponse du prestataire, sans données de carte
  cree_le timestamptz not null default now(),
  unique (prestataire, reference_prestataire)
);

-- -----------------------------------------------------------------------------
-- Bibliothèque : droits d'accès, appareils, favoris
-- -----------------------------------------------------------------------------
create table droits_acces (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references profils (id),
  piste_id uuid not null references pistes (id),
  commande_id uuid not null references commandes (id),
  accorde_le timestamptz not null default now(),
  revoque_le timestamptz,              -- remboursement, fraude
  unique (client_id, piste_id, commande_id)
);

create table appareils (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references profils (id) on delete cascade,
  nom text not null,
  empreinte_hachee text not null,      -- jamais l'identifiant brut
  autorise_le timestamptz not null default now(),
  derniere_utilisation timestamptz,
  retire_le timestamptz,
  unique (client_id, empreinte_hachee)
);

-- Limite d'appareils actifs, appliquée en base.
create or replace function verifier_limite_appareils() returns trigger
language plpgsql as $$
declare
  limite integer := (select (valeur)::int from parametres where cle = 'appareils_max');
begin
  if (select count(*) from appareils where client_id = new.client_id and retire_le is null) >= limite then
    raise exception 'Nombre maximal d''appareils atteint (%)', limite;
  end if;
  return new;
end $$;
create trigger limite_appareils before insert on appareils
  for each row execute function verifier_limite_appareils();

-- Journal des lectures : chaque URL signée délivrée est tracée (abus, DRM futur).
create table lectures (
  id bigint generated always as identity primary key,
  client_id uuid not null references profils (id),
  piste_id uuid not null references pistes (id),
  appareil_id uuid references appareils (id),
  delivree_le timestamptz not null default now(),
  expire_le timestamptz not null
);

create table favoris (
  client_id uuid not null references profils (id) on delete cascade,
  type type_produit not null,
  produit_id uuid not null,
  ajoute_le timestamptz not null default now(),
  primary key (client_id, type, produit_id)
);

-- -----------------------------------------------------------------------------
-- Signalements (modération)
-- -----------------------------------------------------------------------------
create table signalements (
  id uuid primary key default gen_random_uuid(),
  auteur_id uuid references profils (id),
  cible_type text not null check (cible_type in ('album', 'piste', 'artiste')),
  cible_id uuid not null,
  motif text not null,
  statut text not null default 'ouvert' check (statut in ('ouvert', 'traite', 'rejete')),
  cree_le timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- Classements : uniquement les ventes payées ET vérifiées, hors annulations,
-- remboursements et fraudes. Un album vendu compte pour l'album.
-- -----------------------------------------------------------------------------
create view ventes_validees with (security_invoker = true) as
select
  l.type,
  coalesce(l.album_id, l.piste_id) as produit_id,
  c.payee_le
from lignes_commande l
join commandes c on c.id = l.commande_id
where c.statut = 'payee'
  and exists (
    select 1 from paiements p
    where p.commande_id = c.id and p.statut = 'verifie' and p.verifie_le is not null
  );

create or replace function classement_ventes(debut timestamptz, fin timestamptz, limite int default 50)
returns table (rang bigint, type type_produit, produit_id uuid, ventes bigint)
language sql stable as $$
  select row_number() over (order by count(*) desc, min(payee_le) asc),
         type, produit_id, count(*)
  from ventes_validees
  where payee_le >= debut and payee_le < fin
  group by type, produit_id
  order by 1
  limit limite;
$$;

-- -----------------------------------------------------------------------------
-- Marketplace (INACTIVE au lancement)
-- -----------------------------------------------------------------------------
create table candidatures_artistes (
  id uuid primary key default gen_random_uuid(),
  compte_id uuid not null references profils (id),
  nom_artiste text not null,
  pays text,
  justificatifs jsonb,
  statut statut_verification not null default 'en_attente',
  examinee_par uuid references profils (id),
  cree_le timestamptz not null default now()
);

create table depots (
  id uuid primary key default gen_random_uuid(),
  artiste_id uuid not null references artistes (id),
  type type_produit not null,
  produit_id uuid not null,
  statut statut_publication not null default 'en_revue',
  note_editoriale text,
  cree_le timestamptz not null default now()
);

create table commissions (
  artiste_id uuid primary key references artistes (id),
  taux_plateforme numeric(5,4) not null check (taux_plateforme between 0 and 1)
);

create table revenus (
  id uuid primary key default gen_random_uuid(),
  artiste_id uuid not null references artistes (id),
  ligne_commande_id uuid not null unique references lignes_commande (id),
  montant_brut_centimes integer not null,
  commission_centimes integer not null,
  montant_net_centimes integer not null,
  disponible_le timestamptz not null
);

create table demandes_retrait (
  id uuid primary key default gen_random_uuid(),
  artiste_id uuid not null references artistes (id),
  montant_centimes integer not null check (montant_centimes > 0),
  statut text not null default 'demandee' check (statut in ('demandee', 'validee', 'payee', 'refusee')),
  cree_le timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- Zentriva Music Awards (INACTIFS au lancement)
-- -----------------------------------------------------------------------------
create table awards_editions (
  id uuid primary key default gen_random_uuid(),
  annee smallint unique not null,
  reglement text not null,             -- règles publiques et vérifiables
  periode_debut date not null,
  periode_fin date not null
);

create table awards_categories (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references awards_editions (id),
  code text not null,                  -- revelation, meilleur_album, meilleur_single, meilleur_artiste, international_*
  nom text not null,
  critere text not null,               -- ex. « ventes validées sur la période »
  unique (edition_id, code)
);

create table awards_resultats (
  categorie_id uuid not null references awards_categories (id),
  rang smallint not null,
  type text not null check (type in ('album', 'piste', 'artiste')),
  cible_id uuid not null,
  score numeric not null,
  donnees_preuve jsonb not null,       -- chiffres sources pour l'audit
  primary key (categorie_id, rang)
);

-- -----------------------------------------------------------------------------
-- Sécurité : RLS
-- -----------------------------------------------------------------------------
alter table parametres enable row level security;
alter table profils enable row level security;
alter table genres enable row level security;
alter table artistes enable row level security;
alter table albums enable row level security;
alter table pistes enable row level security;
alter table commandes enable row level security;
alter table lignes_commande enable row level security;
alter table paiements enable row level security;
alter table droits_acces enable row level security;
alter table appareils enable row level security;
alter table lectures enable row level security;
alter table favoris enable row level security;
alter table signalements enable row level security;
alter table candidatures_artistes enable row level security;
alter table depots enable row level security;
alter table commissions enable row level security;
alter table revenus enable row level security;
alter table demandes_retrait enable row level security;
alter table awards_editions enable row level security;
alter table awards_categories enable row level security;
alter table awards_resultats enable row level security;

-- Catalogue public : seulement le contenu publié. Les chemins audio ne sont
-- pas secrets en soi (bucket privé), mais on ne les expose pas pour autant :
-- le navigateur lira une vue sans ces colonnes (à créer en phase 2).
create policy "genres lisibles" on genres for select using (true);
create policy "artistes lisibles" on artistes for select using (verification = 'verifie');
create policy "albums publies" on albums for select using (statut = 'publie');
create policy "pistes publiees" on pistes for select using (statut = 'publie');

create policy "mon profil" on profils for select using (id = auth.uid());
create policy "mes commandes" on commandes for select using (client_id = auth.uid());
create policy "mes lignes" on lignes_commande for select
  using (exists (select 1 from commandes c where c.id = commande_id and c.client_id = auth.uid()));
create policy "mes droits" on droits_acces for select using (client_id = auth.uid());
create policy "mes appareils" on appareils for select using (client_id = auth.uid());
create policy "mes favoris" on favoris for all using (client_id = auth.uid()) with check (client_id = auth.uid());
create policy "signaler" on signalements for insert with check (auteur_id = auth.uid());

-- Administration : lecture complète pour les admins (écritures via serveur).
create policy "admin commandes" on commandes for select using (est_admin());
create policy "admin paiements" on paiements for select using (est_admin());
create policy "admin signalements" on signalements for select using (est_admin());
