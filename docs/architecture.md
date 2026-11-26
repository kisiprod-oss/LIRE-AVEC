# Architecture et plan de développement

## Phases

| Phase | Contenu | Condition |
|---|---|---|
| 1 | Interface et présentation de la boutique | **livrée** |
| 2 | Base de données dédiée, comptes clients, administration, stockage audio privé, extraits | validation de la phase 1, choix de l'hébergement |
| 3 | Paiements vérifiés côté serveur, bibliothèque, classements réels | choix du prestataire de paiement validé |
| 4 | Marketplace multi-artistes, Zentriva Music Awards | décision éditoriale et juridique |

Aucun service payant ne sera ajouté sans validation préalable.

## Catalogue

Le modèle TypeScript (`src/lib/catalogue/types.ts`) suit le schéma SQL
(`db/migrations/20261126120000_schema_zentriva.sql`). Les pages ne lisent
le catalogue qu'au travers de `requetes.ts`. Passer du fichier d'exemple à la
base ne touche donc pas les pages.

## Paiements (phase 3)

Règle : **aucun accès sans paiement vérifié par le serveur.**

1. Le navigateur envoie seulement des identifiants de produits. Le serveur
   recalcule les prix depuis la base et crée la commande `en_attente`.
2. Le prestataire confirme par webhook signé. Le serveur **revérifie** le
   paiement par un appel direct à l'API du prestataire (montant, devise,
   référence) avant de passer la commande à `payee` et le paiement à `verifie`.
3. Seulement ensuite, il crée les lignes `droits_acces`. Un album donne un
   droit sur chacun de ses titres.
4. Un remboursement, une annulation ou une fraude révoque les droits
   (`revoque_le`) et retire la vente des classements.

Le retour du navigateur vers la page de confirmation n'a aucune valeur de
preuve : il affiche seulement l'état lu sur le serveur.

## Fichiers audio (phase 2)

- Les originaux et les extraits sont dans un **bucket privé**. Aucune URL
  publique n'existe, et rien n'est placé dans `public/`.
- La lecture passe par une route serveur qui vérifie la session, le droit
  d'accès (ou le statut public d'un extrait) et l'appareil. Elle délivre
  ensuite une **URL signée de courte durée** (de l'ordre de quelques minutes),
  tracée dans `lectures`.
- **Appareils** : 3 au maximum par client (paramètre `appareils_max`), avec
  une limite imposée par un déclencheur en base. L'identifiant d'appareil est
  stocké haché.
- **Vers une DRM** : la route de lecture est le seul point de distribution.
  Elle pourra servir plus tard des flux chiffrés (HLS AES, puis Widevine,
  FairPlay ou PlayReady via un fournisseur de licences) sans changer le modèle
  de droits.
- Limite assumée : aucune technique n'empêche totalement l'enregistrement du
  son (capture analogique ou logicielle). L'interface ne prétend pas le
  contraire.

## Classements

`classement_ventes(debut, fin)` compte seulement les lignes de commandes
`payee` dont le paiement est `verifie`. Les commandes remboursées, annulées ou
frauduleuses ont un autre statut : elles sont donc exclues. Les égalités sont
départagées par la date de la première vente. Les périodes sont la semaine
(du lundi au dimanche), le mois et l'année civils, en heure de Paris. Les
fiches statistiques d'un artiste ou d'un produit agrègent la même vue.

## Marketplace (phase 4, inactive)

Tables prévues : `candidatures_artistes` (inscription et vérification du
profil), `depots` (dépôt et validation éditoriale), `commissions`, `revenus`
(net calculé par ligne de commande payée) et `demandes_retrait`. Le rôle
`artiste` existe dans `profils`. L'interrupteur `marketplace_active` reste à
`false`.

## Zentriva Music Awards (phase 4, inactifs)

`awards_editions` contient le règlement public, `awards_categories` les
catégories (révélation, meilleur album, meilleur single, meilleur artiste,
catégories internationales) avec un critère explicite, et `awards_resultats`
les résultats, avec `donnees_preuve` pour l'audit. Les résultats seront
calculés depuis les ventes validées, selon des règles publiées à l'avance.

## Sécurité

- RLS activée sur toutes les tables. Les écritures sensibles passent par le
  serveur, avec la clé `service_role`, jamais exposée au navigateur.
- Les secrets ne sont jamais versionnés (`.env*` est ignoré par git, seul
  `.env.example` est suivi).
- En-têtes HTTP : `X-Frame-Options: DENY`, `frame-ancestors 'none'`,
  `nosniff`, `Referrer-Policy` et `Permissions-Policy` (`next.config.ts`).
- `/admin` renvoie 404 tant que l'administration n'est pas activée. Ensuite,
  le rôle `admin` sera vérifié côté serveur à chaque requête.
