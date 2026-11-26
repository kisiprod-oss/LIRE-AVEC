import type { Metadata } from "next";
import Link from "next/link";
import { CarteAlbum, EnTetePage, EtatVide, Grille, TitreSection } from "@/components/cartes";
import { ListePistes } from "@/components/liste-pistes";
import { IconeRecherche } from "@/components/icones";
import { rechercher } from "@/lib/catalogue/requetes";

export const metadata: Metadata = { title: "Recherche" };

export default async function Recherche(props: PageProps<"/recherche">) {
  const { q } = await props.searchParams;
  const requete = (Array.isArray(q) ? q[0] : q ?? "").slice(0, 100);
  const resultats = rechercher(requete);
  const total = resultats.artistes.length + resultats.albums.length + resultats.pistes.length;

  return (
    <>
      <EnTetePage titre="Recherche" />
      <form action="/recherche" role="search" className="mb-8">
        <label className="flex items-center gap-3 rounded-full bg-surface px-5 py-3 ring-1 ring-bordure focus-within:ring-bordeaux-clair">
          <IconeRecherche className="size-5 text-attenue" />
          <span className="sr-only">Rechercher un titre, un artiste ou un album</span>
          <input
            name="q"
            type="search"
            defaultValue={requete}
            placeholder="Titre, artiste ou album"
            autoComplete="off"
            maxLength={100}
            className="w-full bg-transparent text-base outline-none placeholder:text-attenue"
          />
        </label>
      </form>

      {requete.trim().length < 2 ? (
        <p className="text-sm text-attenue">Saisissez au moins deux caractères.</p>
      ) : total === 0 ? (
        <EtatVide titre={`Aucun résultat pour « ${requete} »`}>
          Vérifiez l&apos;orthographe ou essayez le nom de l&apos;artiste.
        </EtatVide>
      ) : (
        <div className="space-y-10">
          {resultats.artistes.length > 0 && (
            <section>
              <TitreSection titre="Artistes" />
              <ul className="flex flex-wrap gap-2">
                {resultats.artistes.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/artiste/${a.slug}`} className="block rounded-full bg-bleu px-4 py-2 text-sm ring-1 ring-bleu-clair hover:bg-bleu-clair">
                      {a.nom}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {resultats.albums.length > 0 && (
            <section>
              <TitreSection titre="Albums" />
              <Grille>
                {resultats.albums.map((a) => <CarteAlbum key={a.id} album={a} />)}
              </Grille>
            </section>
          )}
          {resultats.pistes.length > 0 && (
            <section>
              <TitreSection titre="Titres" />
              <ListePistes pistes={resultats.pistes} avecPochette />
            </section>
          )}
        </div>
      )}
    </>
  );
}
