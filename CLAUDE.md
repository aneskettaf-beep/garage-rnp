# Garage RNP — consignes pour Claude

Site vitrine statique Astro du Garage RNP (Annecy). Hébergé sur Cloudflare Pages, connecté à ce dépôt GitHub.
Réglages et commandes : voir `README.md`.

## Déployer une modification

Le déploiement est automatique : **un push sur `main` = mise en ligne** (Cloudflare reconstruit le site en 1 à 2 min).

1. Faire la modification.
2. Vérifier : `npm run build` doit finir sans erreur (`npx astro check` pour les types).
3. Montrer le résultat à l'utilisateur en local avant de publier :
   `npm run preview -- --host`, puis donner `http://localhost:4321/` et l'adresse Wi-Fi du PC
   (`http://<IP Wi-Fi>:4321/`) pour qu'il teste sur son téléphone.
4. Quand il valide : commit (message clair), puis `git push origin main`.
5. Pour un changement risqué, pousser sur une autre branche : Cloudflare donne une URL de prévisualisation sans toucher la production.

Ne jamais pousser sans l'accord de l'utilisateur. Ne pas réécrire l'historique de `main` (pas de force push).

Ancien hébergement : la branche `gh-pages` (GitHub Pages) n'est plus mise à jour. Le site de production est celui de Cloudflare.

## Règles du projet

- **Mobile d'abord** : la plupart des clients viennent du téléphone. Vérifier chaque changement en 390 px de large et en desktop.
- **Réservation uniquement par téléphone** : le bouton d'appel doit rester visible (en-tête). Pas de barre d'appel fixe en bas d'écran : l'utilisateur l'a refusée.
- **Infos du garage** (nom, adresse, téléphone, horaires, tarifs, liens, note Google) : uniquement dans `src/data/garage.ts`. Nom, adresse et téléphone identiques à la fiche Google.
- **Pneus d'occasion = activité principale** : toujours présentés avant les pneus neufs et mis en avant.
- **Leboncoin** : une partie du stock seulement y est publiée. Tout lien vers Leboncoin doit rappeler d'appeler pour confirmer la dispo (composant `LeboncoinStock.astro`).
- **Style** : fond sombre, rouge `#e10600`, titres Montserrat italique, obliques rouges. Visuels colorés avec photos.
- **Photos** : dans `src/assets/photos/`, origine et licence notées dans `CREDITS.md`. Les images générées par IA sont acceptées par l'utilisateur.
- **Aucun cookie ni script tiers** : la CSP de `public/_headers` est stricte. Pour ajouter un outil tiers (Analytics, Ads), activer `CookieBanner.astro` et ajouter ses domaines à la CSP.
- Note Google affichée mais jamais balisée en `AggregateRating`. Ne pas inventer d'avis.
