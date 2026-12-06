# Garage RNP — site web

Site vitrine statique du Garage RNP (pneus neufs et d'occasion, entretien, Annecy).
Construit avec [Astro](https://astro.build), hébergé sur **Cloudflare Pages**, déployé automatiquement à chaque `git push` sur `main`.

## Développement local

```bash
npm ci            # installe les dépendances (Node 24, voir .nvmrc)
npm run dev       # serveur de dev : http://localhost:4321
npm run build     # génère le site dans dist/
npm run preview   # sert dist/ : http://localhost:4321
npm run preview -- --host   # idem, accessible depuis un téléphone sur le même Wi-Fi
```

## Déploiement (Cloudflare Pages, connecté à GitHub)

Réglages du projet Cloudflare Pages (Workers & Pages → Create → Pages → Connect to Git → ce dépôt) :

| Réglage | Valeur |
| --- | --- |
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(vide)* |
| Variable d'environnement (facultatif) | `SITE_URL` = URL publique du site, sans `/` final |

- La version de Node est lue dans `.nvmrc` (24).
- `SITE_URL` sert aux balises canonical, Open Graph et au sitemap. Valeur par défaut : `https://www.garage-rnp.fr`.
  Tant que le domaine n'est pas branché, mettre l'adresse `https://<projet>.pages.dev`.
- En-têtes HTTP (sécurité, cache) : `public/_headers`. Page 404 : `src/pages/404.astro`.
- Chaque push sur `main` redéploie la production. Chaque autre branche ou pull request obtient une URL de prévisualisation.

## Où modifier quoi

| Quoi | Où |
| --- | --- |
| Téléphone, adresse, horaires, tarifs, lien Leboncoin, note Google | `src/data/garage.ts` (source unique) |
| Pages | `src/pages/*.astro` |
| Composants (en-tête, hero, cartes, encart Leboncoin…) | `src/components/` |
| Couleurs, typos, styles communs | `src/styles/global.css` |
| Photos | `src/assets/photos/` (origine et licences : `CREDITS.md`) |
