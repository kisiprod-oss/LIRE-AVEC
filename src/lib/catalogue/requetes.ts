/**
 * Accès au catalogue. Toutes les pages passent par ces fonctions : en phase 2,
 * seul ce fichier changera pour lire la base au lieu du fichier de données.
 */
import { albums, artistes, genres, pistes } from "./donnees";
import type {
  Album,
  Artiste,
  Genre,
  LigneClassement,
  PeriodeClassement,
  Piste,
  Produit,
} from "./types";

const parDateDecroissante = (a: { datePublication: string }, b: { datePublication: string }) =>
  b.datePublication.localeCompare(a.datePublication);

export function tousLesAlbums(): Album[] {
  return [...albums].sort(parDateDecroissante);
}

export function tousLesSingles(): Piste[] {
  return pistes.filter((p) => p.single).sort(parDateDecroissante);
}

export function toutesLesPistes(): Piste[] {
  return [...pistes];
}

export function tousLesGenres(): Genre[] {
  return genres;
}

export function tousLesArtistes(): Artiste[] {
  return artistes;
}

export function albumParSlug(slug: string): Album | undefined {
  return albums.find((a) => a.slug === slug);
}

export function pisteParSlug(slug: string): Piste | undefined {
  return pistes.find((p) => p.slug === slug);
}

export function pisteParId(id: string): Piste | undefined {
  return pistes.find((p) => p.id === id);
}

export function albumParId(id: string): Album | undefined {
  return albums.find((a) => a.id === id);
}

export function artisteParSlug(slug: string): Artiste | undefined {
  return artistes.find((a) => a.slug === slug);
}

export function genreParSlug(slug: string): Genre | undefined {
  return genres.find((g) => g.slug === slug);
}

export function pistesDeLAlbum(album: Album): Piste[] {
  return album.pisteIds
    .map((id) => pisteParId(id))
    .filter((p): p is Piste => Boolean(p));
}

export function dureeAlbum(album: Album): number {
  return pistesDeLAlbum(album).reduce((total, p) => total + p.dureeSecondes, 0);
}

/** Albums et singles, du plus récent au plus ancien. */
export function nouveautes(limite?: number): Produit[] {
  const produits: Produit[] = [
    ...albums.map((a) => ({ type: "album" as const, produit: a })),
    ...tousLesSingles()
      .filter((p) => !p.albumSlug)
      .map((p) => ({ type: "piste" as const, produit: p })),
  ].sort((a, b) => parDateDecroissante(a.produit, b.produit));
  return limite ? produits.slice(0, limite) : produits;
}

export function produitsDuGenre(slug: string) {
  return {
    albums: tousLesAlbums().filter((a) => a.genreSlug === slug),
    pistes: pistes.filter((p) => p.genreSlug === slug).sort(parDateDecroissante),
  };
}

export function produitsDeLArtiste(slug: string) {
  return {
    albums: tousLesAlbums().filter((a) => a.artisteSlug === slug),
    singles: tousLesSingles().filter((p) => p.artisteSlug === slug),
  };
}

/** Normalise pour une recherche insensible à la casse et aux accents. */
function normaliser(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

/** Recherche par titre, artiste ou album. */
export function rechercher(requete: string) {
  const q = normaliser(requete);
  if (q.length < 2) return { artistes: [], albums: [], pistes: [] };

  const nomArtiste = (slug: string) => artisteParSlug(slug)?.nom ?? "";
  const titreAlbum = (slug?: string) => (slug ? albumParSlug(slug)?.titre ?? "" : "");

  return {
    artistes: artistes.filter((a) => normaliser(a.nom).includes(q)),
    albums: tousLesAlbums().filter(
      (a) => normaliser(a.titre).includes(q) || normaliser(nomArtiste(a.artisteSlug)).includes(q),
    ),
    pistes: pistes.filter(
      (p) =>
        normaliser(p.titre).includes(q) ||
        normaliser(nomArtiste(p.artisteSlug)).includes(q) ||
        normaliser(titreAlbum(p.albumSlug)).includes(q),
    ),
  };
}

/**
 * Classement des ventes.
 *
 * Les positions viendront UNIQUEMENT des transactions payées et validées côté
 * serveur (vue `classement_ventes`, voir db/migrations), hors remboursements,
 * annulations et fraudes. Tant que les paiements ne sont pas activés, il n'y a
 * aucune vente : le classement est vide, et aucune position n'est inventée.
 */
export function classement(periode: PeriodeClassement): LigneClassement[] {
  void periode;
  return [];
}
