"use client";

import Link from "next/link";
import { usePanier, type ArticlePanier } from "./panier";

/**
 * Bouton « Acheter » : ajoute le produit au panier. Le paiement lui-même
 * n'est pas activé en phase 1, ce que le panier indique clairement.
 */
export function BoutonAcheter({
  article,
  libelle,
  compact = false,
  nomAccessible,
}: {
  article: ArticlePanier;
  libelle: string;
  compact?: boolean;
  /** Nom lu par les lecteurs d'écran quand le libellé visible est seulement un prix. */
  nomAccessible?: string;
}) {
  const { ajouter, contient, inclusDansUnAlbum, pret } = usePanier();
  const dansLePanier = pret && contient(article);
  const inclus = pret && article.type === "piste" && inclusDansUnAlbum(article.id);

  const taille = compact ? "px-3 py-1.5 text-xs" : "w-full px-5 py-3 text-sm sm:w-auto";

  if (inclus) {
    return <span className={`inline-block rounded-full text-attenue ring-1 ring-bordure ${taille}`}>Inclus dans l&apos;album</span>;
  }
  if (dansLePanier) {
    return (
      <Link
        href="/panier"
        className={`inline-block rounded-full text-center font-medium ring-1 ring-bordeaux-clair text-bordeaux-clair hover:bg-bordeaux/20 ${taille}`}
      >
        Dans le panier
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={() => ajouter(article)}
      aria-label={nomAccessible}
      className={`rounded-full bg-bordeaux font-medium text-white transition-colors hover:bg-bordeaux-survol ${taille}`}
    >
      {libelle}
    </button>
  );
}
