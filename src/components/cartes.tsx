import Link from "next/link";
import type { Album, Piste, Produit } from "@/lib/catalogue/types";
import { artisteParSlug } from "@/lib/catalogue/requetes";
import { annee, formaterDuree, formaterPrix } from "@/lib/format";
import { Pochette } from "./pochette";

function nomArtiste(slug: string) {
  return artisteParSlug(slug)?.nom ?? "Artiste inconnu";
}

export function CarteAlbum({ album }: { album: Album }) {
  const artiste = nomArtiste(album.artisteSlug);
  return (
    <Link href={`/album/${album.slug}`} className="group block">
      <Pochette pochette={album.pochette} titre={album.titre} artiste={artiste} />
      <div className="mt-2 space-y-0.5">
        <p className="truncate text-sm font-medium group-hover:underline">{album.titre}</p>
        <p className="truncate text-xs text-attenue">
          {artiste} · Album · {annee(album.datePublication)}
        </p>
        <p className="text-sm font-medium">{formaterPrix(album.prixCentimes)}</p>
      </div>
    </Link>
  );
}

export function CartePiste({ piste }: { piste: Piste }) {
  const artiste = nomArtiste(piste.artisteSlug);
  return (
    <Link href={`/titre/${piste.slug}`} className="group block">
      <Pochette pochette={piste.pochette} titre={piste.titre} artiste={artiste} />
      <div className="mt-2 space-y-0.5">
        <p className="truncate text-sm font-medium group-hover:underline">{piste.titre}</p>
        <p className="truncate text-xs text-attenue">
          {artiste} · Single · {formaterDuree(piste.dureeSecondes)}
        </p>
        <p className="text-sm font-medium">{formaterPrix(piste.prixCentimes)}</p>
      </div>
    </Link>
  );
}

export function CarteProduit({ produit }: { produit: Produit }) {
  return produit.type === "album" ? <CarteAlbum album={produit.produit} /> : <CartePiste piste={produit.produit} />;
}

/** Grille responsive : 2 colonnes sur mobile, jusqu'à 5 sur grand écran. */
export function Grille({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">{children}</div>;
}

/** Rangée défilante horizontalement sur mobile, grille sur grand écran. */
export function Rangee({ children }: { children: React.ReactNode }) {
  return (
    <div className="defilement -mx-4 flex gap-4 overflow-x-auto px-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
      {children}
    </div>
  );
}

export function ElementRangee({ children }: { children: React.ReactNode }) {
  return <div className="w-[42%] shrink-0 sm:w-[30%] lg:w-auto">{children}</div>;
}

export function TitreSection({
  titre,
  lien,
  sousTitre,
}: {
  titre: string;
  lien?: { href: string; libelle: string };
  sousTitre?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-lg font-semibold sm:text-xl">{titre}</h2>
        {sousTitre && <p className="text-sm text-attenue">{sousTitre}</p>}
      </div>
      {lien && (
        <Link href={lien.href} className="shrink-0 text-sm text-bordeaux-clair hover:underline">
          {lien.libelle}
        </Link>
      )}
    </div>
  );
}

export function EnTetePage({ titre, description }: { titre: string; description?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{titre}</h1>
      {description && <p className="mt-1 max-w-2xl text-sm text-attenue sm:text-base">{description}</p>}
    </div>
  );
}

export function BadgeExemple() {
  return (
    <span className="inline-flex items-center rounded-full border border-bordure bg-eleve px-2 py-0.5 text-[11px] uppercase tracking-wider text-attenue">
      Contenu d&apos;exemple
    </span>
  );
}

export function EtatVide({ titre, children }: { titre: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-bordure bg-noir-doux px-5 py-10 text-center">
      <p className="font-medium">{titre}</p>
      {children && <div className="mx-auto mt-2 max-w-md text-sm text-attenue">{children}</div>}
    </div>
  );
}
