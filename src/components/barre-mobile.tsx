"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconeAccueil, IconeBibliotheque, IconeEtoile, IconePanier, IconeRecherche } from "./icones";
import { estActif } from "./liens-sections";
import { usePanier } from "./panier";

const onglets = [
  { href: "/", libelle: "Boutique", Icone: IconeAccueil },
  { href: "/nouveautes", libelle: "Nouveautés", Icone: IconeEtoile },
  { href: "/recherche", libelle: "Recherche", Icone: IconeRecherche },
  { href: "/panier", libelle: "Panier", Icone: IconePanier },
  { href: "/bibliotheque", libelle: "Ma musique", Icone: IconeBibliotheque },
];

/** Barre d'onglets fixée en bas de l'écran, sur mobile uniquement. */
export function BarreMobile() {
  const chemin = usePathname();
  const { articles, pret } = usePanier();
  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-bleu-clair bg-bleu/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-5">
        {onglets.map(({ href, libelle, Icone }) => {
          const actif = estActif(chemin, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={actif ? "page" : undefined}
                className={`relative flex flex-col items-center gap-0.5 py-2 text-[11px] ${
                  actif ? "text-texte" : "text-attenue"
                }`}
              >
                <Icone className="size-[22px]" />
                {libelle}
                {href === "/panier" && pret && articles.length > 0 && (
                  <span className="absolute left-1/2 top-1 ml-2 grid h-4 min-w-4 place-items-center rounded-full bg-bordeaux px-1 text-[10px] font-semibold text-texte">
                    {articles.length}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
