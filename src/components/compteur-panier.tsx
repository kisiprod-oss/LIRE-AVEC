"use client";

import Link from "next/link";
import { IconePanier } from "./icones";
import { usePanier } from "./panier";

export function CompteurPanier() {
  const { articles, pret } = usePanier();
  const n = pret ? articles.length : 0;
  return (
    <Link
      href="/panier"
      className="relative grid size-10 place-items-center rounded-full hover:bg-bleu-clair"
      aria-label={n > 0 ? `Panier, ${n} article${n > 1 ? "s" : ""}` : "Panier"}
    >
      <IconePanier />
      {n > 0 && (
        <span className="absolute right-0.5 top-0.5 grid min-w-5 h-5 place-items-center rounded-full bg-bordeaux px-1 text-[11px] font-semibold">
          {n}
        </span>
      )}
    </Link>
  );
}
