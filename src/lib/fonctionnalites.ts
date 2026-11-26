/**
 * Interrupteurs des fonctionnalités de Zentriva Music.
 *
 * Phase 1 (présentation) : tout ce qui touche à l'argent, aux comptes ou aux
 * fichiers audio est désactivé. Ces valeurs sont lues côté serveur ET côté
 * navigateur : elles ne doivent jamais servir de seule protection. Les routes
 * serveur des phases suivantes revérifieront chaque droit.
 */
export const fonctionnalites = {
  /** Paiement réel (vérifié côté serveur) — désactivé tant que non validé. */
  paiements: false,
  /** Comptes clients et bibliothèque personnelle. */
  comptesClients: false,
  /** Lecture des extraits audio (liens temporaires signés). */
  extraitsAudio: false,
  /** Ouverture aux artistes indépendants (inscription, dépôt, revenus). */
  marketplace: false,
  /** Zentriva Music Awards. */
  awards: false,
  /** Espace administrateur. */
  administration: false,
} as const;

export type Fonctionnalite = keyof typeof fonctionnalites;
