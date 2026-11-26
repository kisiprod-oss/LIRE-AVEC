import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeExemple, TitreSection } from "@/components/cartes";
import { BlocDroits } from "@/components/bloc-droits";
import { BoutonAcheter } from "@/components/bouton-panier";
import { ExtraitAudio } from "@/components/extrait-audio";
import { InfosProduit, LienArtiste, lignesCommunes } from "@/components/fiche-produit";
import { ListePistes } from "@/components/liste-pistes";
import { Pochette } from "@/components/pochette";
import {
  albumParSlug,
  artisteParSlug,
  dureeAlbum,
  genreParSlug,
  pistesDeLAlbum,
  tousLesAlbums,
} from "@/lib/catalogue/requetes";
import { formaterDureeLongue, formaterPrix } from "@/lib/format";

export function generateStaticParams() {
  return tousLesAlbums().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/album/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const album = albumParSlug(slug);
  if (!album) return { title: "Album introuvable" };
  const artiste = artisteParSlug(album.artisteSlug)?.nom;
  return { title: `${album.titre} — ${artiste}`, description: album.description };
}

export default async function FicheAlbum(props: PageProps<"/album/[slug]">) {
  const { slug } = await props.params;
  const album = albumParSlug(slug);
  if (!album) notFound();
  const artiste = artisteParSlug(album.artisteSlug);
  const pistes = pistesDeLAlbum(album);
  const prixALUnite = pistes.reduce((t, p) => t + p.prixCentimes, 0);
  const economie = prixALUnite - album.prixCentimes;

  return (
    <article className="space-y-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,340px)_1fr] md:gap-10">
        <div className="mx-auto w-full max-w-[320px] md:max-w-none">
          <Pochette pochette={album.pochette} titre={album.titre} artiste={artiste?.nom ?? ""} taille="grande" prioritaire />
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-bordeaux-clair">Album</span>
            {album.exemple && <BadgeExemple />}
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{album.titre}</h1>
          {artiste && <LienArtiste artiste={artiste} />}
          <p className="text-sm leading-relaxed text-attenue sm:text-base">{album.description}</p>

          <div className="space-y-2 rounded-xl bg-bleu p-4 ring-1 ring-bleu-clair">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-attenue">Album complet · {pistes.length} titres</span>
              <span className="text-2xl font-semibold">{formaterPrix(album.prixCentimes)}</span>
            </div>
            {economie > 0 && (
              <p className="text-xs text-attenue">
                Soit {formaterPrix(economie)} de moins que les {pistes.length} titres achetés séparément.
              </p>
            )}
            <BoutonAcheter article={{ type: "album", id: album.id }} libelle="Acheter l'album" />
          </div>

          <ExtraitAudio titre={pistes[0]?.titre ?? album.titre} />
        </div>
      </div>

      <InfosProduit
        lignes={[
          ...lignesCommunes(genreParSlug(album.genreSlug), album.datePublication),
          { terme: "Durée totale", valeur: formaterDureeLongue(dureeAlbum(album)) },
          { terme: "Label", valeur: artiste?.label ?? "—" },
        ]}
      />

      <section>
        <TitreSection titre="Liste des titres" sousTitre="Chaque titre peut aussi être acheté à l'unité." />
        <ListePistes pistes={pistes} />
      </section>

      <BlocDroits licence={album.licence} />
    </article>
  );
}
