import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeExemple } from "@/components/cartes";
import { BlocDroits } from "@/components/bloc-droits";
import { BoutonAcheter } from "@/components/bouton-panier";
import { ExtraitAudio } from "@/components/extrait-audio";
import { InfosProduit, LienArtiste, lignesCommunes } from "@/components/fiche-produit";
import { Pochette } from "@/components/pochette";
import {
  albumParSlug,
  artisteParSlug,
  genreParSlug,
  pisteParSlug,
  toutesLesPistes,
} from "@/lib/catalogue/requetes";
import { formaterDuree, formaterPrix } from "@/lib/format";

export function generateStaticParams() {
  return toutesLesPistes().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/titre/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const piste = pisteParSlug(slug);
  if (!piste) return { title: "Titre introuvable" };
  return { title: `${piste.titre} — ${artisteParSlug(piste.artisteSlug)?.nom}`, description: piste.description };
}

export default async function FicheTitre(props: PageProps<"/titre/[slug]">) {
  const { slug } = await props.params;
  const piste = pisteParSlug(slug);
  if (!piste) notFound();
  const artiste = artisteParSlug(piste.artisteSlug);
  const album = piste.albumSlug ? albumParSlug(piste.albumSlug) : undefined;

  return (
    <article className="space-y-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,340px)_1fr] md:gap-10">
        <div className="mx-auto w-full max-w-[320px] md:max-w-none">
          <Pochette pochette={piste.pochette} titre={piste.titre} artiste={artiste?.nom ?? ""} taille="grande" prioritaire />
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-bordeaux-clair">{piste.single ? "Single" : "Titre"}</span>
            {piste.exemple && <BadgeExemple />}
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{piste.titre}</h1>
          {artiste && <LienArtiste artiste={artiste} />}
          <p className="text-sm leading-relaxed text-attenue sm:text-base">{piste.description}</p>

          <div className="space-y-3 rounded-xl bg-bleu p-4 ring-1 ring-bleu-clair">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-attenue">Titre à l&apos;unité</span>
              <span className="text-2xl font-semibold">{formaterPrix(piste.prixCentimes)}</span>
            </div>
            <BoutonAcheter article={{ type: "piste", id: piste.id }} libelle="Acheter le titre" />
            {album && (
              <p className="text-xs text-attenue">
                Ce titre figure sur l&apos;album{" "}
                <Link href={`/album/${album.slug}`} className="text-texte underline-offset-2 hover:underline">
                  « {album.titre} »
                </Link>{" "}
                ({formaterPrix(album.prixCentimes)}, {album.pisteIds.length} titres).
              </p>
            )}
          </div>

          <ExtraitAudio titre={piste.titre} />
        </div>
      </div>

      <InfosProduit
        lignes={[
          ...lignesCommunes(genreParSlug(piste.genreSlug), piste.datePublication),
          { terme: "Durée", valeur: formaterDuree(piste.dureeSecondes) },
          {
            terme: album ? "Album" : "Label",
            valeur: album ? (
              <Link href={`/album/${album.slug}`} className="hover:underline">{album.titre}</Link>
            ) : (
              artiste?.label ?? "—"
            ),
          },
        ]}
      />

      <BlocDroits licence={piste.licence} />
    </article>
  );
}
