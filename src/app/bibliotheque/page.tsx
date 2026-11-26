import type { Metadata } from "next";
import { EnTetePage } from "@/components/cartes";
import { APPAREILS_MAX } from "@/lib/licences";

export const metadata: Metadata = { title: "Ma bibliothèque", robots: { index: false } };

const rubriques = [
  { titre: "Mes achats", texte: "Toutes vos commandes payées, avec leur facture." },
  { titre: "Mes albums", texte: "Les albums complets que vous avez achetés." },
  { titre: "Mes chansons", texte: "Les titres achetés à l'unité ou inclus dans vos albums." },
  { titre: "Mon historique", texte: "Vos commandes et remboursements, dans l'ordre chronologique." },
  { titre: "Mes favoris", texte: "Les albums et titres que vous souhaitez retrouver." },
  { titre: "Mes appareils autorisés", texte: `Jusqu'à ${APPAREILS_MAX} appareils peuvent lire vos achats. Vous pourrez en retirer un à tout moment.` },
];

/**
 * Espace client — structure seulement en phase 1.
 * Les comptes et l'accès aux fichiers (liens de lecture temporaires, contrôle
 * côté serveur) seront activés aux phases 2 et 3.
 */
export default function Bibliotheque() {
  return (
    <>
      <EnTetePage
        titre="Ma bibliothèque"
        description="Votre espace personnel ouvrira avec les premières ventes."
      />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rubriques.map((r) => (
          <li key={r.titre} className="rounded-xl bg-surface p-5 ring-1 ring-bordure">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-semibold">{r.titre}</h2>
              <span className="rounded-full bg-eleve px-2 py-0.5 text-[11px] text-attenue">Bientôt</span>
            </div>
            <p className="mt-2 text-sm text-attenue">{r.texte}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-xs leading-relaxed text-attenue">
        Les morceaux achetés seront lus en streaming depuis votre bibliothèque, au moyen de liens temporaires. Comme
        pour toute musique numérique, aucun dispositif ne peut empêcher totalement l&apos;enregistrement du son ; vos
        achats restent soumis aux droits d&apos;utilisation de chaque produit.
      </p>
    </>
  );
}
