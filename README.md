# Zentriva Music

**La musique nous rassemble.**

Boutique musicale internationale de l'univers KISI PRODUCTION, conçue pour
accueillir plus tard des artistes indépendants du monde entier.

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # vérification complète (types + pages)
npm run lint
```

Aucune variable d'environnement n'est nécessaire en phase 1.

## État : phase 1, présentation

| Fonction | État |
|---|---|
| Boutique, Nouveautés, Albums, Singles, Genres | ✅ en ligne |
| Recherche par titre, artiste ou album | ✅ (insensible aux accents) |
| Fiches album, titre et artiste | ✅ |
| Panier (achat d'un titre ou de l'album complet) | ✅ conservé sur l'appareil |
| Meilleures ventes (semaine, mois, année) | ⏸ vide tant qu'il n'y a pas de ventes réelles |
| Extraits audio | ⏸ emplacement prêt, aucun fichier servi |
| Validation de commande et paiement | ⛔ désactivé, bouton grisé |
| Bibliothèque client | ⏸ structure seulement |
| Administration (`/admin`) | ⛔ renvoie 404 |
| Marketplace et Awards | ⛔ schéma prévu, rien d'activé |

Les interrupteurs sont dans `src/lib/fonctionnalites.ts`.

**Catalogue d'exemple** : tous les artistes, titres et prix de
`src/lib/catalogue/donnees.ts` sont fictifs et marqués « Contenu d'exemple »
dans l'interface. Ils sont à remplacer par le vrai catalogue KISI PRODUCTION.
Les prix sont en euros, stockés en centimes.

## Organisation

```
src/
  app/                pages (une par section de la boutique)
  components/         en-tête, barre mobile, cartes, pochette, panier…
  lib/
    catalogue/        types, données d'exemple, requêtes (seul point d'accès)
    fonctionnalites.ts  interrupteurs des fonctions non activées
    licences.ts       droits d'utilisation
db/migrations/        schéma cible PostgreSQL (non appliqué)
docs/architecture.md  sécurité, audio, paiements, marketplace
```

Toutes les pages lisent le catalogue via `src/lib/catalogue/requetes.ts` :
en phase 2, seul ce fichier changera pour lire la base de données.

## Identité visuelle

Palette définie dans `src/app/globals.css` :

- **noir** (`bg-noir`) pour les fonds ;
- **gris** (`bg-surface`, `bg-eleve`, `text-attenue`) pour les surfaces et les textes secondaires ;
- **bleu foncé** (`bg-bleu`) pour la navigation et les sections structurantes ;
- **bordeaux** (`bg-bordeaux`) pour les boutons d'action.

Conçu d'abord pour le mobile, avec une barre d'onglets en bas de l'écran.
Les animations se limitent à des changements de couleur, désactivés si
l'appareil demande moins d'animations.

## Suite

Voir `docs/architecture.md` pour le plan des phases 2 à 4.
