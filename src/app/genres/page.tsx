import type { Metadata } from "next";
import Link from "next/link";
import { EnTetePage } from "@/components/cartes";
import { produitsDuGenre, tousLesGenres } from "@/lib/catalogue/requetes";

export const metadata: Metadata = { title: "Genres musicaux" };

export default function Genres() {
  return (
    <>
      <EnTetePage titre="Genres musicaux" description="Explorez le catalogue par univers musical." />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tousLesGenres().map((g) => {
          const { albums, pistes } = produitsDuGenre(g.slug);
          return (
            <li key={g.slug}>
              <Link
                href={`/genres/${g.slug}`}
                className="block h-full rounded-xl bg-bleu p-5 ring-1 ring-bleu-clair transition-colors hover:bg-bleu-clair"
              >
                <p className="text-lg font-semibold">{g.nom}</p>
                <p className="mt-1 text-sm text-attenue">{g.description}</p>
                <p className="mt-3 text-xs text-attenue">
                  {albums.length} album{albums.length > 1 ? "s" : ""} · {pistes.length} titre{pistes.length > 1 ? "s" : ""}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
