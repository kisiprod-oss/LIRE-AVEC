import Link from "next/link";
import {
  BadgeExemple,
  CarteAlbum,
  CartePiste,
  CarteProduit,
  ElementRangee,
  Rangee,
  TitreSection,
} from "@/components/cartes";
import { Pochette } from "@/components/pochette";
import { BoutonAcheter } from "@/components/bouton-panier";
import {
  artisteParSlug,
  nouveautes,
  tousLesAlbums,
  tousLesGenres,
  tousLesSingles,
} from "@/lib/catalogue/requetes";
import { formaterPrix } from "@/lib/format";

export default function Boutique() {
  const [vedette] = tousLesAlbums();
  const artisteVedette = artisteParSlug(vedette.artisteSlug)?.nom ?? "";

  return (
    <div className="space-y-12">
      {/* En vedette */}
      <section className="overflow-hidden rounded-2xl bg-bleu ring-1 ring-bleu-clair">
        <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[minmax(0,320px)_1fr] md:items-center">
          <Link href={`/album/${vedette.slug}`} className="mx-auto w-full max-w-[280px] md:max-w-none">
            <Pochette pochette={vedette.pochette} titre={vedette.titre} artiste={artisteVedette} taille="grande" prioritaire />
          </Link>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-[0.2em] text-bordeaux-clair">Nouvel album</span>
              {vedette.exemple && <BadgeExemple />}
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{vedette.titre}</h1>
            <p className="text-attenue">{artisteVedette}</p>
            <p className="max-w-xl text-sm text-attenue sm:text-base">{vedette.description}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <BoutonAcheter
                article={{ type: "album", id: vedette.id }}
                libelle={`Acheter l'album · ${formaterPrix(vedette.prixCentimes)}`}
              />
              <Link
                href={`/album/${vedette.slug}`}
                className="rounded-full px-5 py-3 text-center text-sm ring-1 ring-bleu-clair hover:bg-bleu-clair"
              >
                Voir les titres
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <TitreSection titre="Nouveautés" lien={{ href: "/nouveautes", libelle: "Tout voir" }} />
        <Rangee>
          {nouveautes(5).map((p) => (
            <ElementRangee key={`${p.type}-${p.produit.id}`}>
              <CarteProduit produit={p} />
            </ElementRangee>
          ))}
        </Rangee>
      </section>

      <section>
        <TitreSection titre="Albums" lien={{ href: "/albums", libelle: "Tous les albums" }} />
        <Rangee>
          {tousLesAlbums().slice(0, 5).map((a) => (
            <ElementRangee key={a.id}>
              <CarteAlbum album={a} />
            </ElementRangee>
          ))}
        </Rangee>
      </section>

      <section>
        <TitreSection titre="Singles" lien={{ href: "/singles", libelle: "Tous les singles" }} />
        <Rangee>
          {tousLesSingles().slice(0, 5).map((p) => (
            <ElementRangee key={p.id}>
              <CartePiste piste={p} />
            </ElementRangee>
          ))}
        </Rangee>
      </section>

      <section className="rounded-2xl bg-surface p-5 ring-1 ring-bordure sm:p-6">
        <TitreSection
          titre="Meilleures ventes"
          sousTitre="Classements hebdomadaire, mensuel et annuel"
          lien={{ href: "/meilleures-ventes", libelle: "Voir les classements" }}
        />
        <p className="text-sm text-attenue">
          Les classements seront publiés dès l&apos;ouverture des ventes. Ils seront calculés uniquement à partir des
          achats réellement payés et validés.
        </p>
      </section>

      <section>
        <TitreSection titre="Genres musicaux" lien={{ href: "/genres", libelle: "Tous les genres" }} />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {tousLesGenres().map((g) => (
            <li key={g.slug}>
              <Link
                href={`/genres/${g.slug}`}
                className="block rounded-xl bg-bleu px-4 py-5 text-sm font-medium ring-1 ring-bleu-clair hover:bg-bleu-clair"
              >
                {g.nom}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
