import Image from "next/image";
import type { Pochette as TypePochette } from "@/lib/catalogue/types";

/**
 * Pochette d'un produit. Affiche l'image réelle si elle existe, sinon un
 * visuel sobre généré à partir des teintes de la palette.
 */
export function Pochette({
  pochette,
  titre,
  artiste,
  taille = "carte",
  prioritaire = false,
}: {
  pochette: TypePochette;
  titre: string;
  artiste: string;
  taille?: "carte" | "grande" | "mini";
  prioritaire?: boolean;
}) {
  const arrondi = taille === "mini" ? "rounded-md" : "rounded-xl";

  if (pochette.image) {
    return (
      <div className={`relative aspect-square overflow-hidden ${arrondi} bg-surface`}>
        <Image
          src={pochette.image}
          alt={`Pochette de « ${titre} » — ${artiste}`}
          fill
          sizes={taille === "grande" ? "(min-width: 768px) 400px, 100vw" : "200px"}
          className="object-cover"
          priority={prioritaire}
        />
      </div>
    );
  }

  const [a, b] = pochette.teintes;
  const id = `g-${titre.replace(/\W/g, "")}-${a.slice(1)}`;
  return (
    <div
      className={`relative aspect-square overflow-hidden ${arrondi} ring-1 ring-white/5`}
      role="img"
      aria-label={`Pochette de « ${titre} » — ${artiste}`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${id})`} />
        <g stroke="rgba(255,255,255,0.14)" fill="none" strokeWidth="0.6">
          {pochette.motif === "ondes" &&
            [30, 40, 50, 60, 70].map((y) => <path key={y} d={`M0 ${y} Q25 ${y - 10} 50 ${y} T100 ${y}`} />)}
          {pochette.motif === "cercles" &&
            [12, 22, 32, 42].map((r) => <circle key={r} cx="70" cy="35" r={r} />)}
          {pochette.motif === "lignes" &&
            [10, 22, 34, 46, 58, 70, 82].map((x) => <path key={x} d={`M${x} 0 L${x + 18} 100`} />)}
          {pochette.motif === "arc" && [20, 32, 44].map((r) => <path key={r} d={`M${50 - r} 100 A${r} ${r} 0 0 1 ${50 + r} 100`} />)}
        </g>
      </svg>
      {taille !== "mini" && (
        <div className="absolute inset-x-0 bottom-0 p-3">
          <p className={`font-semibold leading-tight ${taille === "grande" ? "text-2xl" : "text-sm"}`}>{titre}</p>
          <p className={`uppercase tracking-[0.15em] text-white/70 ${taille === "grande" ? "text-xs mt-1" : "text-[10px]"}`}>
            {artiste}
          </p>
        </div>
      )}
    </div>
  );
}
