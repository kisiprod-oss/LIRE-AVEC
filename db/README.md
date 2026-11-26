# Base de données

**Aucune base n'est encore créée pour Zentriva.** Les migrations de
`migrations/` décrivent le schéma cible (PostgreSQL, compatible Supabase) et
s'appliqueront dans l'ordre de leur nom.

| Migration | Rôle | Appliquée |
|---|---|---|
| `20261126120000_schema_zentriva` | Catalogue, commandes, paiements, droits d'accès, appareils, classements, marketplace et Awards (inactifs), RLS | non |

Le schéma a été vérifié sur un PostgreSQL 16 local, avec une simulation de
`auth.users` et `auth.uid()`. Il s'exécute sans erreur. À relire avant la
phase 2.
