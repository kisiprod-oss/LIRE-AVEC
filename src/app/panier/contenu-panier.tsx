"use client";

import Link from "next/link";
import { EtatVide } from "@/components/cartes";
import { Pochette } from "@/components/pochette";
import { usePanier } from "@/components/panier";
import { albumParId, artisteParSlug, pisteParId } from "@/lib/catalogue/requetes";
import { fonctionnalites } from "@/lib/fonctionnalites";
import { formaterPrix } from "@/lib/format";

export function ContenuPanier() {
  const { articles, pret, retirer, vider } = usePanier();

  if (!pret) return <p className="text-sm text-attenue">Chargement du panier…</p>;
  if (articles.length === 0) {
    return (
      <EtatVide titre="Votre panier est vide">
        <Link href="/" className="text-bordeaux-clair hover:underline">Découvrir la boutique</Link>
      </EtatVide>
    );
  }

  const lignes = articles.flatMap((a) => {
    const p = a.type === "album" ? albumParId(a.id) : pisteParId(a.id);
    if (!p) return [];
    return [{
      article: a,
      titre: p.titre,
      artiste: artisteParSlug(p.artisteSlug)?.nom ?? "",
      pochette: p.pochette,
      prix: p.prixCentimes,
      href: a.type === "album" ? `/album/${p.slug}` : `/titre/${p.slug}`,
    }];
  });
  // Total indicatif : le montant facturé sera recalculé par le serveur.
  const total = lignes.reduce((t, l) => t + l.prix, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <ul className="divide-y divide-bordure rounded-xl bg-noir-doux ring-1 ring-bordure">
        {lignes.map((l) => (
          <li key={`${l.article.type}-${l.article.id}`} className="flex items-center gap-3 p-3 sm:p-4">
            <div className="w-14 shrink-0">
              <Pochette pochette={l.pochette} titre={l.titre} artiste={l.artiste} taille="mini" />
            </div>
            <div className="min-w-0 flex-1">
              <Link href={l.href} className="block truncate text-sm font-medium hover:underline">{l.titre}</Link>
              <p className="truncate text-xs text-attenue">
                {l.artiste} · {l.article.type === "album" ? "Album complet" : "Titre"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium tabular-nums">{formaterPrix(l.prix)}</p>
              <button type="button" onClick={() => retirer(l.article)} className="text-xs text-attenue hover:text-texte hover:underline">
                Retirer
              </button>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit space-y-4 rounded-xl bg-surface p-5 ring-1 ring-bordure">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-attenue">Total TTC</span>
          <span className="text-2xl font-semibold tabular-nums">{formaterPrix(total)}</span>
        </div>
        <button
          type="button"
          disabled={!fonctionnalites.paiements}
          className="w-full rounded-full bg-bordeaux px-5 py-3 text-sm font-medium text-white hover:bg-bordeaux-survol disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-bordeaux"
        >
          Valider la commande
        </button>
        {!fonctionnalites.paiements && (
          <p className="rounded-lg bg-bleu p-3 text-xs leading-relaxed text-attenue ring-1 ring-bleu-clair">
            Les paiements ne sont pas encore ouverts : aucune commande ne peut être passée pour le moment. Votre
            panier est conservé sur cet appareil.
          </p>
        )}
        <button type="button" onClick={vider} className="w-full text-center text-xs text-attenue hover:text-texte hover:underline">
          Vider le panier
        </button>
      </aside>
    </div>
  );
}
