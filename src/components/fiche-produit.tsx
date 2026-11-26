import Link from "next/link";
import { IconeVerifie } from "./icones";
import type { Artiste, Genre } from "@/lib/catalogue/types";
import { formaterDate } from "@/lib/format";

/** Tableau des informations d'un produit (genre, date, durée…). */
export function InfosProduit({ lignes }: { lignes: { terme: string; valeur: React.ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-surface p-4 text-sm ring-1 ring-bordure sm:grid-cols-4">
      {lignes.map((l) => (
        <div key={l.terme}>
          <dt className="text-xs text-attenue">{l.terme}</dt>
          <dd className="mt-0.5 font-medium">{l.valeur}</dd>
        </div>
      ))}
    </dl>
  );
}

export function lignesCommunes(genre: Genre | undefined, datePublication: string) {
  return [
    {
      terme: "Genre",
      valeur: genre ? (
        <Link href={`/genres/${genre.slug}`} className="hover:underline">{genre.nom}</Link>
      ) : (
        "—"
      ),
    },
    { terme: "Publication", valeur: formaterDate(datePublication) },
  ];
}

export function LienArtiste({ artiste }: { artiste: Artiste }) {
  return (
    <Link href={`/artiste/${artiste.slug}`} className="inline-flex items-center gap-1.5 text-attenue hover:text-texte">
      {artiste.nom}
      {artiste.verifie && (
        <span className="text-bordeaux-clair" title="Profil vérifié">
          <IconeVerifie />
          <span className="sr-only">Profil vérifié</span>
        </span>
      )}
    </Link>
  );
}
