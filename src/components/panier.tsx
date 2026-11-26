"use client";

/**
 * Panier côté navigateur (phase 1).
 *
 * Il ne contient que des identifiants de produits : les prix sont toujours
 * relus depuis le catalogue, et en phase 3 ils seront recalculés côté serveur
 * au moment de la commande. Le contenu du panier n'a aucune valeur de preuve.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { albumParId, pisteParId } from "@/lib/catalogue/requetes";

export type ArticlePanier = { type: "album" | "piste"; id: string };

type Panier = {
  articles: ArticlePanier[];
  pret: boolean;
  ajouter: (article: ArticlePanier) => void;
  retirer: (article: ArticlePanier) => void;
  vider: () => void;
  contient: (article: ArticlePanier) => boolean;
  /** Vrai si le titre est déjà couvert par un album du panier. */
  inclusDansUnAlbum: (pisteId: string) => boolean;
};

const CLE = "zentriva-panier-v1";
const ContextePanier = createContext<Panier | null>(null);

function memeArticle(a: ArticlePanier, b: ArticlePanier) {
  return a.type === b.type && a.id === b.id;
}

function lireStockage(): ArticlePanier[] {
  try {
    const brut = window.localStorage.getItem(CLE);
    const valeur: unknown = brut ? JSON.parse(brut) : [];
    if (!Array.isArray(valeur)) return [];
    // On ne garde que les produits qui existent encore au catalogue.
    return valeur.filter(
      (a): a is ArticlePanier =>
        a &&
        typeof a.id === "string" &&
        ((a.type === "album" && albumParId(a.id)) || (a.type === "piste" && pisteParId(a.id))),
    );
  } catch {
    return [];
  }
}

export function FournisseurPanier({ children }: { children: React.ReactNode }) {
  const [articles, setArticles] = useState<ArticlePanier[]>([]);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    // Lecture différée du stockage local : il n'existe pas côté serveur.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setArticles(lireStockage());
    setPret(true);
  }, []);

  useEffect(() => {
    if (!pret) return;
    try {
      window.localStorage.setItem(CLE, JSON.stringify(articles));
    } catch {
      // Stockage indisponible (navigation privée) : le panier reste en mémoire.
    }
  }, [articles, pret]);

  const ajouter = useCallback((article: ArticlePanier) => {
    setArticles((actuels) => {
      if (actuels.some((a) => memeArticle(a, article))) return actuels;
      if (article.type === "album") {
        // L'album remplace ses titres achetés à l'unité.
        const ids = new Set(albumParId(article.id)?.pisteIds ?? []);
        return [...actuels.filter((a) => !(a.type === "piste" && ids.has(a.id))), article];
      }
      return [...actuels, article];
    });
  }, []);

  const retirer = useCallback((article: ArticlePanier) => {
    setArticles((actuels) => actuels.filter((a) => !memeArticle(a, article)));
  }, []);

  const vider = useCallback(() => setArticles([]), []);

  const valeur = useMemo<Panier>(
    () => ({
      articles,
      pret,
      ajouter,
      retirer,
      vider,
      contient: (article) => articles.some((a) => memeArticle(a, article)),
      inclusDansUnAlbum: (pisteId) =>
        articles.some((a) => a.type === "album" && albumParId(a.id)?.pisteIds.includes(pisteId)),
    }),
    [articles, pret, ajouter, retirer, vider],
  );

  return <ContextePanier.Provider value={valeur}>{children}</ContextePanier.Provider>;
}

export function usePanier(): Panier {
  const panier = useContext(ContextePanier);
  if (!panier) throw new Error("usePanier doit être utilisé dans <FournisseurPanier>.");
  return panier;
}
