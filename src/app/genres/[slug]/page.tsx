import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CarteAlbum, EnTetePage, EtatVide, Grille, TitreSection } from "@/components/cartes";
import { ListePistes } from "@/components/liste-pistes";
import { genreParSlug, produitsDuGenre, tousLesGenres } from "@/lib/catalogue/requetes";

export function generateStaticParams() {
  return tousLesGenres().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata(props: PageProps<"/genres/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return { title: genreParSlug(slug)?.nom ?? "Genre introuvable" };
}

export default async function PageGenre(props: PageProps<"/genres/[slug]">) {
  const { slug } = await props.params;
  const genre = genreParSlug(slug);
  if (!genre) notFound();
  const { albums, pistes } = produitsDuGenre(slug);

  return (
    <>
      <EnTetePage titre={genre.nom} description={genre.description} />
      {albums.length === 0 && pistes.length === 0 && <EtatVide titre="Aucun titre dans ce genre pour le moment." />}
      {albums.length > 0 && (
        <section className="mb-10">
          <TitreSection titre="Albums" />
          <Grille>
            {albums.map((a) => <CarteAlbum key={a.id} album={a} />)}
          </Grille>
        </section>
      )}
      {pistes.length > 0 && (
        <section>
          <TitreSection titre="Titres" />
          <ListePistes pistes={pistes} avecPochette />
        </section>
      )}
    </>
  );
}
