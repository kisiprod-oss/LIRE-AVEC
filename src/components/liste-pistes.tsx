import Link from "next/link";
import type { Piste } from "@/lib/catalogue/types";
import { artisteParSlug } from "@/lib/catalogue/requetes";
import { formaterDuree, formaterPrix } from "@/lib/format";
import { BoutonAcheter } from "./bouton-panier";
import { Pochette } from "./pochette";

/** Liste des titres (d'un album, d'une recherche, d'un genre). */
export function ListePistes({ pistes, avecPochette = false }: { pistes: Piste[]; avecPochette?: boolean }) {
  return (
    <ol className="divide-y divide-bordure overflow-hidden rounded-xl bg-noir-doux ring-1 ring-bordure">
      {pistes.map((p) => {
        const artiste = artisteParSlug(p.artisteSlug)?.nom ?? "";
        return (
          <li key={p.id} className="flex items-center gap-3 px-3 py-3 sm:px-4">
            {avecPochette ? (
              <div className="w-11 shrink-0">
                <Pochette pochette={p.pochette} titre={p.titre} artiste={artiste} taille="mini" />
              </div>
            ) : (
              <span className="w-6 shrink-0 text-center text-sm tabular-nums text-attenue">{p.numero}</span>
            )}
            <div className="min-w-0 flex-1">
              <Link href={`/titre/${p.slug}`} className="block truncate text-sm font-medium hover:underline">
                {p.titre}
              </Link>
              <p className="truncate text-xs text-attenue">
                {artiste} · {formaterDuree(p.dureeSecondes)}
              </p>
            </div>
            <BoutonAcheter article={{ type: "piste", id: p.id }} libelle={formaterPrix(p.prixCentimes)}
              nomAccessible={`Acheter « ${p.titre} », ${formaterPrix(p.prixCentimes)}`}
              compact
            />
          </li>
        );
      })}
    </ol>
  );
}
