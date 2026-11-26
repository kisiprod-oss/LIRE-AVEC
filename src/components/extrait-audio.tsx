import { fonctionnalites } from "@/lib/fonctionnalites";
import { IconeLecture } from "./icones";

/** Durée des extraits prévue (en secondes). */
export const DUREE_EXTRAIT = 30;

/**
 * Emplacement de l'extrait audio.
 *
 * Aucun fichier audio n'est servi en phase 1. En phase 2, le lecteur
 * demandera à une route serveur un lien temporaire signé vers un extrait
 * de 30 secondes stocké dans un espace privé ; le fichier original ne sera
 * jamais exposé publiquement.
 */
export function ExtraitAudio({ titre }: { titre: string }) {
  const actif = fonctionnalites.extraitsAudio;
  return (
    <div className="flex items-center gap-3 rounded-xl bg-surface p-3 ring-1 ring-bordure">
      <button
        type="button"
        disabled={!actif}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-texte text-noir disabled:cursor-not-allowed disabled:opacity-40"
        aria-label={`Écouter l'extrait de « ${titre} »`}
      >
        <IconeLecture />
      </button>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">Extrait de {DUREE_EXTRAIT} secondes</p>
        <p className="text-xs text-attenue">
          {actif ? "Écoute en streaming protégé." : "L'écoute des extraits sera disponible prochainement."}
        </p>
      </div>
    </div>
  );
}
