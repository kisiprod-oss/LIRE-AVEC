import type { LicenceId } from "./catalogue/types";

export type Licence = {
  nom: string;
  resume: string;
  autorise: string[];
  interdit: string[];
};

/** Nombre d'appareils qui pourront lire un achat (appliqué côté serveur en phase 2). */
export const APPAREILS_MAX = 3;

export const licences: Record<LicenceId, Licence> = {
  "personnelle-standard": {
    nom: "Licence personnelle",
    resume:
      "L'achat donne un droit d'écoute privé et personnel. Il ne transfère aucun droit d'auteur ni droit voisin.",
    autorise: [
      "Écoute privée, sans limite de durée, depuis votre bibliothèque Zentriva.",
      `Lecture sur ${APPAREILS_MAX} appareils autorisés au maximum, modifiables depuis votre espace client.`,
    ],
    interdit: [
      "Diffusion publique (lieu ouvert au public, radio, événement, réseau social).",
      "Revente, location, partage ou mise à disposition du fichier.",
      "Synchronisation avec une vidéo, une publicité ou un jeu.",
      "Modification, remix ou échantillonnage sans accord écrit de l'ayant droit.",
    ],
  },
};
