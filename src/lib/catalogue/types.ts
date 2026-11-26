/**
 * Modèle du catalogue. Il reflète le schéma SQL prévu (db/migrations) pour
 * que le passage du fichier de données à la base ne change pas les pages.
 */

export type Genre = {
  slug: string;
  nom: string;
  description: string;
};

export type Artiste = {
  slug: string;
  nom: string;
  pays: string;
  biographie: string;
  /** Label ou maison de production. Au lancement : KISI PRODUCTION. */
  label: string;
  /** Profil vérifié par l'équipe éditoriale (prévu pour la marketplace). */
  verifie: boolean;
  /** Contenu de démonstration, à remplacer par le vrai catalogue. */
  exemple: boolean;
};

/** Visuel de pochette généré, en attendant les vraies images. */
export type Pochette = {
  /** Chemin d'une vraie pochette (dans /public ou un stockage d'images). */
  image?: string;
  teintes: [string, string];
  motif: "ondes" | "cercles" | "lignes" | "arc";
};

/** Licence d'utilisation attachée à un produit. */
export type LicenceId = "personnelle-standard";

export type Piste = {
  id: string;
  slug: string;
  titre: string;
  artisteSlug: string;
  genreSlug: string;
  description: string;
  datePublication: string; // AAAA-MM-JJ
  dureeSecondes: number;
  /** Prix à l'unité, en centimes d'euro. */
  prixCentimes: number;
  /** Album d'appartenance, absent pour un single isolé. */
  albumSlug?: string;
  numero?: number;
  /** Mis en avant comme single (sorti seul ou extrait d'un album). */
  single: boolean;
  pochette: Pochette;
  licence: LicenceId;
  exemple: boolean;
};

export type Album = {
  id: string;
  slug: string;
  titre: string;
  artisteSlug: string;
  genreSlug: string;
  description: string;
  datePublication: string;
  /** Prix de l'album complet, en centimes d'euro. */
  prixCentimes: number;
  pisteIds: string[];
  pochette: Pochette;
  licence: LicenceId;
  exemple: boolean;
};

export type Produit =
  | { type: "album"; produit: Album }
  | { type: "piste"; produit: Piste };

/** Périodes des classements de ventes. */
export type PeriodeClassement = "hebdomadaire" | "mensuel" | "annuel";

export type LigneClassement = {
  position: number;
  produit: Produit;
  ventesValidees: number;
};
