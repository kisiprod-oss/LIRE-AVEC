"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const sections = [
  { href: "/", libelle: "Boutique" },
  { href: "/nouveautes", libelle: "Nouveautés" },
  { href: "/albums", libelle: "Albums" },
  { href: "/singles", libelle: "Singles" },
  { href: "/meilleures-ventes", libelle: "Meilleures ventes" },
  { href: "/genres", libelle: "Genres" },
];

export function estActif(chemin: string, href: string) {
  return href === "/" ? chemin === "/" : chemin === href || chemin.startsWith(`${href}/`);
}

/** Rangée des sections de la boutique, défilable sur mobile. */
export function LiensSections() {
  const chemin = usePathname();
  return (
    <nav aria-label="Sections de la boutique" className="mx-auto max-w-6xl">
      <ul className="defilement flex gap-1 overflow-x-auto px-3 pb-2">
        {sections.map((s) => {
          const actif = estActif(chemin, s.href);
          return (
            <li key={s.href} className="shrink-0">
              <Link
                href={s.href}
                aria-current={actif ? "page" : undefined}
                className={`block rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  actif ? "bg-texte text-noir font-medium" : "text-attenue hover:text-texte hover:bg-bleu-clair"
                }`}
              >
                {s.libelle}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
