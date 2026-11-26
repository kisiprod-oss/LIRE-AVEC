import Link from "next/link";
import { Logo } from "./entete";

export function Pied() {
  return (
    <footer className="mt-16 border-t border-bordure bg-noir-doux">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-attenue">La musique nous rassemble.</p>
          <p className="text-xs text-attenue">Une plateforme de l&apos;univers KISI PRODUCTION.</p>
        </div>
        <nav aria-label="Boutique" className="text-sm">
          <h2 className="mb-3 font-medium">Boutique</h2>
          <ul className="space-y-2 text-attenue">
            <li><Link href="/albums" className="hover:text-texte">Albums</Link></li>
            <li><Link href="/singles" className="hover:text-texte">Singles</Link></li>
            <li><Link href="/meilleures-ventes" className="hover:text-texte">Meilleures ventes</Link></li>
            <li><Link href="/genres" className="hover:text-texte">Genres</Link></li>
          </ul>
        </nav>
        <nav aria-label="Informations" className="text-sm">
          <h2 className="mb-3 font-medium">Informations</h2>
          <ul className="space-y-2 text-attenue">
            <li><Link href="/droits" className="hover:text-texte">Droits d&apos;utilisation</Link></li>
            <li><Link href="/bibliotheque" className="hover:text-texte">Ma bibliothèque</Link></li>
          </ul>
        </nav>
      </div>
      <p className="border-t border-bordure px-4 py-4 text-center text-xs text-attenue">
        © {new Date().getFullYear()} Zentriva Music · KISI PRODUCTION
      </p>
    </footer>
  );
}
