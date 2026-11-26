import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeExemple, CarteAlbum, CartePiste, Grille, TitreSection } from "@/components/cartes";
import { IconeVerifie } from "@/components/icones";
import { artisteParSlug, produitsDeLArtiste, tousLesArtistes } from "@/lib/catalogue/requetes";

export function generateStaticParams() {
  return tousLesArtistes().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/artiste/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return { title: artisteParSlug(slug)?.nom ?? "Artiste introuvable" };
}

export default async function FicheArtiste(props: PageProps<"/artiste/[slug]">) {
  const { slug } = await props.params;
  const artiste = artisteParSlug(slug);
  if (!artiste) notFound();
  const { albums, singles } = produitsDeLArtiste(slug);

  return (
    <div className="space-y-10">
      <header className="rounded-2xl bg-bleu p-5 ring-1 ring-bleu-clair sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-[0.2em] text-bordeaux-clair">Artiste · {artiste.label}</span>
          {artiste.exemple && <BadgeExemple />}
        </div>
        <h1 className="mt-2 flex items-center gap-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {artiste.nom}
          {artiste.verifie && (
            <span className="text-bordeaux-clair" title="Profil vérifié">
              <IconeVerifie className="size-6" />
              <span className="sr-only">Profil vérifié</span>
            </span>
          )}
        </h1>
        <p className="mt-1 text-sm text-attenue">{artiste.pays}</p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-attenue sm:text-base">{artiste.biographie}</p>
      </header>

      {albums.length > 0 && (
        <section>
          <TitreSection titre="Albums" />
          <Grille>{albums.map((a) => <CarteAlbum key={a.id} album={a} />)}</Grille>
        </section>
      )}
      {singles.length > 0 && (
        <section>
          <TitreSection titre="Singles" />
          <Grille>{singles.map((p) => <CartePiste key={p.id} piste={p} />)}</Grille>
        </section>
      )}

      {/* Fiche statistique : alimentée par les ventes validées à partir de la phase 3. */}
      <section className="rounded-xl bg-surface p-5 ring-1 ring-bordure">
        <TitreSection titre="Statistiques" sousTitre="Basées sur les ventes payées et validées" />
        <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          {[
            { terme: "Albums", valeur: String(albums.length) },
            { terme: "Singles", valeur: String(singles.length) },
            { terme: "Ventes validées", valeur: "—" },
            { terme: "Meilleur classement", valeur: "—" },
          ].map((s) => (
            <div key={s.terme}>
              <dt className="text-xs text-attenue">{s.terme}</dt>
              <dd className="mt-0.5 text-xl font-semibold tabular-nums">{s.valeur}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-attenue">Les statistiques de ventes seront affichées après l&apos;ouverture des ventes.</p>
      </section>
    </div>
  );
}
