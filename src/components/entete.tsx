import Link from "next/link";
import { IconeRecherche } from "./icones";
import { CompteurPanier } from "./compteur-panier";
import { LiensSections } from "./liens-sections";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Zentriva Music, accueil">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
        <rect width="32" height="32" rx="8" fill="var(--zm-bordeaux)" />
        <path d="M9 10h14L9 22h14" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinejoin="round" />
      </svg>
      <span className="text-[15px] font-semibold tracking-[0.18em] uppercase">
        Zentriva <span className="text-attenue font-normal">Music</span>
      </span>
    </Link>
  );
}

export function Entete() {
  return (
    <header className="sticky top-0 z-30 bg-bleu/95 backdrop-blur border-b border-bleu-clair">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
        <Logo />
        <form action="/recherche" className="ml-auto hidden flex-1 max-w-sm md:block" role="search">
          <label className="flex items-center gap-2 rounded-full bg-noir/40 px-4 py-2 text-sm ring-1 ring-bleu-clair focus-within:ring-bordeaux-clair">
            <IconeRecherche className="size-4 text-attenue" />
            <span className="sr-only">Rechercher</span>
            <input
              name="q"
              type="search"
              placeholder="Titre, artiste ou album"
              className="w-full bg-transparent outline-none placeholder:text-attenue"
            />
          </label>
        </form>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Link
            href="/recherche"
            className="grid size-10 place-items-center rounded-full hover:bg-bleu-clair md:hidden"
            aria-label="Rechercher"
          >
            <IconeRecherche />
          </Link>
          <CompteurPanier />
        </div>
      </div>
      <LiensSections />
    </header>
  );
}
