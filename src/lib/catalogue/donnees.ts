/**
 * Catalogue de DÉMONSTRATION de KISI PRODUCTION.
 *
 * Tous les artistes, titres et prix ci-dessous sont des exemples (`exemple:
 * true`) affichés comme tels. Ils seront remplacés par le vrai catalogue, puis
 * déplacés en base (voir db/migrations) en phase 2.
 */
import type { Album, Artiste, Genre, Piste, Pochette } from "./types";

export const LABEL_KISI = "KISI PRODUCTION";

export const genres: Genre[] = [
  { slug: "afrobeat", nom: "Afrobeat", description: "Rythmes afro, cuivres et grooves hypnotiques." },
  { slug: "rumba", nom: "Rumba", description: "Guitares chantantes et mélodies héritées de la rumba congolaise." },
  { slug: "mbalax", nom: "Mbalax", description: "Percussions sabar et énergie de la scène sénégalaise." },
  { slug: "rnb-soul", nom: "R&B / Soul", description: "Voix soul, harmonies et productions modernes." },
  { slug: "hip-hop", nom: "Hip-hop", description: "Rap, beats et écritures urbaines." },
  { slug: "gospel", nom: "Gospel", description: "Chœurs, ferveur et chants inspirés." },
];

export const artistes: Artiste[] = [
  {
    slug: "nala-sow",
    nom: "Nala Sow",
    pays: "Sénégal",
    biographie:
      "Voix soul et écriture intime, Nala Sow mêle R&B et percussions d'Afrique de l'Ouest. Artiste fictive utilisée pour la démonstration.",
    label: LABEL_KISI,
    verifie: true,
    exemple: true,
  },
  {
    slug: "kemi-adebayo",
    nom: "Kemi Adebayo",
    pays: "Nigeria",
    biographie:
      "Héritier de l'afrobeat des années 70, Kemi Adebayo modernise les cuivres et les grooves longs. Artiste fictif utilisé pour la démonstration.",
    label: LABEL_KISI,
    verifie: true,
    exemple: true,
  },
  {
    slug: "les-voix-de-kinshasa",
    nom: "Les Voix de Kinshasa",
    pays: "RD Congo",
    biographie:
      "Collectif de guitaristes et chanteurs autour de la rumba et du gospel. Groupe fictif utilisé pour la démonstration.",
    label: LABEL_KISI,
    verifie: true,
    exemple: true,
  },
  {
    slug: "mc-zander",
    nom: "MC Zander",
    pays: "Côte d'Ivoire",
    biographie:
      "Rappeur d'Abidjan aux textes précis et aux productions minimalistes. Artiste fictif utilisé pour la démonstration.",
    label: LABEL_KISI,
    verifie: true,
    exemple: true,
  },
];

const PRIX_TITRE = 129; // 1,29 €

type DefinitionTitre = { titre: string; duree: string; single?: boolean };

function secondes(duree: string): number {
  const [m, s] = duree.split(":").map(Number);
  return m * 60 + s;
}

function slugifier(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const pistes: Piste[] = [];
const albums: Album[] = [];

function ajouterAlbum(a: {
  slug: string;
  titre: string;
  artisteSlug: string;
  genreSlug: string;
  description: string;
  datePublication: string;
  prixCentimes: number;
  pochette: Pochette;
  titres: DefinitionTitre[];
}) {
  const pisteIds = a.titres.map((t, i) => {
    const id = `${a.slug}-${i + 1}`;
    pistes.push({
      id,
      slug: `${slugifier(t.titre)}-${a.artisteSlug}`,
      titre: t.titre,
      artisteSlug: a.artisteSlug,
      genreSlug: a.genreSlug,
      description: `Titre ${i + 1} de l'album « ${a.titre} ».`,
      datePublication: a.datePublication,
      dureeSecondes: secondes(t.duree),
      prixCentimes: PRIX_TITRE,
      albumSlug: a.slug,
      numero: i + 1,
      single: t.single ?? false,
      pochette: a.pochette,
      licence: "personnelle-standard",
      exemple: true,
    });
    return id;
  });
  albums.push({
    id: a.slug,
    slug: a.slug,
    titre: a.titre,
    artisteSlug: a.artisteSlug,
    genreSlug: a.genreSlug,
    description: a.description,
    datePublication: a.datePublication,
    prixCentimes: a.prixCentimes,
    pisteIds,
    pochette: a.pochette,
    licence: "personnelle-standard",
    exemple: true,
  });
}

function ajouterSingle(s: {
  titre: string;
  artisteSlug: string;
  genreSlug: string;
  description: string;
  datePublication: string;
  duree: string;
  pochette: Pochette;
}) {
  const slug = `${slugifier(s.titre)}-${s.artisteSlug}`;
  pistes.push({
    id: slug,
    slug,
    titre: s.titre,
    artisteSlug: s.artisteSlug,
    genreSlug: s.genreSlug,
    description: s.description,
    datePublication: s.datePublication,
    dureeSecondes: secondes(s.duree),
    prixCentimes: PRIX_TITRE,
    single: true,
    pochette: s.pochette,
    licence: "personnelle-standard",
    exemple: true,
  });
}

ajouterAlbum({
  slug: "horizons-de-sel",
  titre: "Horizons de sel",
  artisteSlug: "nala-sow",
  genreSlug: "rnb-soul",
  description:
    "Un premier album entre soul feutrée et percussions sabar, écrit entre Dakar et Paris. Dix titres sur l'exil, la mer et le retour.",
  datePublication: "2026-11-14",
  prixCentimes: 999,
  pochette: { teintes: ["#6b1028", "#0f1f3d"], motif: "ondes" },
  titres: [
    { titre: "Marée haute", duree: "3:42", single: true },
    { titre: "Saint-Louis", duree: "4:05" },
    { titre: "Lettre à ma mère", duree: "3:58" },
    { titre: "Sel", duree: "2:51" },
    { titre: "Teranga", duree: "4:20", single: true },
    { titre: "Le dernier ferry", duree: "3:37" },
    { titre: "Baobab", duree: "3:12" },
    { titre: "Rentrer", duree: "4:44" },
  ],
});

ajouterAlbum({
  slug: "lagos-electrique",
  titre: "Lagos électrique",
  artisteSlug: "kemi-adebayo",
  genreSlug: "afrobeat",
  description:
    "Huit morceaux longs, cuivres à l'avant et basse ronde : un hommage à l'afrobeat des origines, enregistré live en studio.",
  datePublication: "2026-09-19",
  prixCentimes: 1099,
  pochette: { teintes: ["#8a1a36", "#1b1c20"], motif: "cercles" },
  titres: [
    { titre: "Danfo Groove", duree: "6:12", single: true },
    { titre: "Third Mainland", duree: "5:48" },
    { titre: "Shakara", duree: "7:03" },
    { titre: "Ojuelegba Night", duree: "5:21" },
    { titre: "Brass Republic", duree: "6:40" },
    { titre: "Ase", duree: "4:55" },
  ],
});

ajouterAlbum({
  slug: "matonge-sessions",
  titre: "Matonge Sessions",
  artisteSlug: "les-voix-de-kinshasa",
  genreSlug: "rumba",
  description:
    "Guitares sebene, chœurs et ballades : une rumba acoustique captée en une seule session, sans artifices.",
  datePublication: "2026-06-05",
  prixCentimes: 899,
  pochette: { teintes: ["#16294f", "#5a0f22"], motif: "lignes" },
  titres: [
    { titre: "Mama Africa", duree: "4:31" },
    { titre: "Fleuve Congo", duree: "5:02", single: true },
    { titre: "Sebene ya Matonge", duree: "6:15" },
    { titre: "Bolingo", duree: "4:09" },
    { titre: "Nzambe na biso", duree: "4:47" },
  ],
});

ajouterSingle({
  titre: "Plateau",
  artisteSlug: "mc-zander",
  genreSlug: "hip-hop",
  description: "Un portrait d'Abidjan au petit matin, sur une production minimaliste.",
  datePublication: "2026-11-07",
  duree: "3:05",
  pochette: { teintes: ["#2a2c31", "#7a1430"], motif: "arc" },
});

ajouterSingle({
  titre: "Ndaje",
  artisteSlug: "nala-sow",
  genreSlug: "mbalax",
  description: "Un titre mbalax festif, porté par les sabars et une ligne de basse dansante.",
  datePublication: "2026-10-24",
  duree: "3:28",
  pochette: { teintes: ["#7a1430", "#0f1f3d"], motif: "cercles" },
});

ajouterSingle({
  titre: "Alléluia Kinshasa",
  artisteSlug: "les-voix-de-kinshasa",
  genreSlug: "gospel",
  description: "Chœur à huit voix et orgue : un gospel enregistré en une prise.",
  datePublication: "2026-10-02",
  duree: "4:12",
  pochette: { teintes: ["#0f1f3d", "#3a3c42"], motif: "ondes" },
});

ajouterSingle({
  titre: "Code Rouge",
  artisteSlug: "mc-zander",
  genreSlug: "hip-hop",
  description: "Le rap le plus frontal de MC Zander, sur un beat drill ralenti.",
  datePublication: "2026-08-15",
  duree: "2:47",
  pochette: { teintes: ["#5a0f22", "#111216"], motif: "lignes" },
});

ajouterSingle({
  titre: "Nuit de Lekki",
  artisteSlug: "kemi-adebayo",
  genreSlug: "afrobeat",
  description: "Un afrobeat plus doux, pensé pour les fins de soirée.",
  datePublication: "2026-11-20",
  duree: "3:54",
  pochette: { teintes: ["#16294f", "#8a1a36"], motif: "arc" },
});

export { pistes, albums };
