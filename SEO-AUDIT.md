# Audit SEO — Garage RNP

- **Date** : 2026-12-06
- **Branche** : `seo-optimisation`
- **Stack** : Astro 7, site 100 % statique (SSG), hébergé sur Cloudflare Pages
- **Build** : `npm run build`, sortie dans `dist/`
- **Build de référence** : 7 pages générées, 0 erreur, 0 warning
- **Méthode** : analyse du HTML généré dans `dist/` (ce que Google reçoit) et des sources dans `src/`

## Ce qui est déjà bon

| # | Point | État |
| --- | --- | --- |
| 3 | `lang="fr"`, `meta charset`, `meta viewport` | OK sur toutes les pages |
| 4 | Un seul H1 par page, H2/H3 sans saut de niveau | OK sur les 7 pages |
| 5 | HTML sémantique (`header`, `nav`, `main`, `footer`, `section`, `article`, `aside`) | OK |
| 6 | Images : `width`/`height` partout (pas de CLS), AVIF + WebP, `loading="lazy"` sous la ligne de flottaison, `eager` + `fetchpriority="high"` pour les images du haut | OK |
| 7 | `canonical` sur chaque page | OK (voir I-4 pour la 404) |
| 8 | Open Graph complet + `twitter:card=summary_large_image`, image 1200×630 | OK |
| 9 | JSON-LD `AutoRepair` + `TireShop` (adresse, horaires, téléphone), `BreadcrumbList` sur les pages internes, `Service` + `OfferCatalog` avec prix sur /pneus/, `Service` sur /entretien/ | OK, JSON valide |
| 10 | `robots.txt` avec lien vers le sitemap, `sitemap-index.xml` (4 pages utiles ; pages légales exclues et en `noindex`) | OK |
| 11 | Liens internes explicites, aucun « cliquez ici », aucun lien cassé | OK |
| 12 | Tous les `target="_blank"` ont `rel="noopener"` | OK |
| 13 | Page 404 personnalisée (`noindex`) | OK |
| 14 | `font-display: swap`, polices auto-hébergées, un seul script (module, différé), image hero préchargée sur l'accueil | OK |
| 15 | Pas une SPA : HTML complet généré au build | Aucun risque d'indexation |
| 16 | Favicon SVG, `apple-touch-icon`, `theme-color` | OK (manifest absent, voir B-3) |
| 17 | Liens avec icône seule : `aria-label` présents (téléphone, logo) | OK |
| 18 | Multilingue | Non concerné |

## Critique

### C-1. Nom de domaine non confirmé
- **Problème** : `canonical`, `og:url`, sitemap, robots et JSON-LD pointaient tous vers `https://www.garage-rnp.fr`. **Résolu le 2026-12-06 : domaine `https://garage-rnp.com`.** Si ce domaine n'appartient pas au garage, ou n'est pas branché sur Cloudflare, Google indexe une URL qui ne répond pas.
- **Fichiers** : `astro.config.mjs`, `src/data/garage.ts` (`url`)
- **Correction** : confirmer le domaine → **[À COMPLÉTER : domaine définitif]**. En attendant, mettre `SITE_URL` dans les réglages Cloudflare (déjà prévu dans le code).
- **Risque de casse** : aucun

### C-2. Mentions légales et confidentialité : hébergeur faux
- **Problème** : les pages indiquent « GitHub Pages / GitHub, Inc. » et « site de démonstration ». Le site est maintenant sur Cloudflare. C'est une obligation légale (LCEN) et un signal de confiance.
- **Fichiers** : `src/pages/mentions-legales.astro` (l.45-47), `src/pages/confidentialite.astro` (l.39-42)
- **Correction** : remplacer par l'hébergeur réel, Cloudflare, Inc. Proposition de texte : « Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis — cloudflare.com ». Supprimer « de démonstration ». La page confidentialité doit aussi parler des journaux techniques de Cloudflare au lieu de ceux de GitHub.
- **Risque de casse** : aucun (texte seul), mais **c'est du texte visible : à valider**

## Important

### I-1. Titres et descriptions : l'occasion et « Annecy entier » sont peu mis en avant
L'occasion est l'activité principale, mais les titres commencent par « neufs ». Aucun quartier d'Annecy n'est cité, sauf Meythet sur /contact/.

| Page | Actuel | Proposition |
| --- | --- | --- |
| `/` title (58) | Pneus neufs et d’occasion, entretien à Annecy \| Garage RNP | **Pneus d’occasion et neufs à Annecy, montage dès 15 € \| Garage RNP** (60) |
| `/` description (153) | Garage RNP à Annecy (Pont de Tasset) : pneus neufs et d’occasion, montage et équilibrage dès 15 € / roue, vidange et freinage. Réservation par téléphone. | **Pneus d’occasion et neufs à Annecy (Cran-Gevrier, Seynod, Annecy-le-Vieux…). Montage dès 15 € / roue, vidange, plaquettes et disques. Appelez le 06 99 88 68 23.** (~155) |
| `/pneus/` title (59) | Montage pneus à Annecy, tarifs dès 15 € / roue \| Garage RNP | **Pneus d’occasion et montage à Annecy dès 15 € \| Garage RNP** (55) |
| `/pneus/` description (155) | Pneus neufs et d'occasion, montage de pneus achetés en ligne… | **Pneus d’occasion contrôlés et pneus neufs à Annecy. Montage et équilibrage dès 15 € / roue, pneus achetés en ligne acceptés. Stock au 06 99 88 68 23.** (~150) |
| `/entretien/` title (60) | Entretien automobile à Annecy : vidange, freins \| Garage RNP | **Vidange, plaquettes et disques à Annecy \| Garage RNP** (51) |
| `/entretien/` description (147) | Vidange, révision et freinage à Annecy… | **Vidange, révision, plaquettes et disques de frein à Annecy, toutes marques. Prix selon votre véhicule : appelez le 06 99 88 68 23 pour un devis.** (~145) |
| `/contact/` title (53) | Contact et accès — Garage RNP, pneus à Annecy Meythet | **Contact, horaires et accès — Garage RNP Annecy** (47) |

- **Fichiers** : `src/pages/index.astro`, `src/pages/pneus.astro`, `src/pages/entretien.astro`, `src/pages/contact.astro` (variables `title` et `description`)
- **Risque de casse** : aucun (invisible sur la page, visible seulement dans Google et les partages)
- **Note** : le H1 de l'accueil (« Pneus neufs & d’occasion à Annecy ») vient de ta maquette. Je ne le touche pas sans ton accord. Proposition : « Pneus d’occasion & neufs à Annecy ».

### I-2. Zone desservie trop étroite dans le JSON-LD
- **Problème** : `areaServed` = Annecy, Meythet, Cran-Gevrier, Seynod, Haute-Savoie. Annecy-le-Vieux et Pringy (communes déléguées d'Annecy) manquent, ainsi que les communes voisines.
- **Fichier** : `src/layouts/Base.astro` (l.43)
- **Correction** : ajouter « Annecy-le-Vieux », « Pringy », « Epagny Metz-Tessy », « Poisy », « Sillingy », à valider selon la clientèle réelle.
- **Risque de casse** : aucun

### I-3. JSON-LD local incomplet
- **Problème** : pas de coordonnées `geo` (utiles pour Google Maps et le pack local). Pas de lien vers la fiche Google dans `sameAs` (seul Leboncoin y est). `image` ne contient que l'image de partage, pas de vraie photo du garage.
- **Fichiers** : `src/layouts/Base.astro`, `src/data/garage.ts`
- **Correction** :
  - ajouter `geo` → **[À COMPLÉTER : latitude/longitude exactes]** (clic droit sur le point dans Google Maps) ;
  - ajouter le lien de la fiche Google dans `sameAs` → **[À COMPLÉTER : URL de la fiche Google Business]** ;
  - mettre la photo de façade dans `image`.
- **Risque de casse** : aucun

### I-4. `canonical` sur la page 404
- **Problème** : la 404 déclare `canonical=/404/`, une URL qui n'existe pas. Elle est en `noindex`, donc l'effet est faible, mais c'est incohérent.
- **Fichiers** : `src/layouts/Base.astro`, `src/pages/404.astro`
- **Correction** : ne pas générer de `canonical` quand la page est en `noindex`.
- **Risque de casse** : aucun

### I-5. Doublon `*.pages.dev`
- **Problème** : Cloudflare publie aussi le site sur `<projet>.pages.dev`. Le `canonical` limite le doublon, mais une redirection est plus propre.
- **Correction** : hors code. Une fois le domaine branché, rediriger `pages.dev` vers le domaine (Bulk Redirects Cloudflare), et rediriger `www.garage-rnp.com` vers `garage-rnp.com`.
- **Risque de casse** : aucun

## Bonus

### B-1. Texte alternatif des photos d'illustration
- Les photos des cartes de l'accueil et des cartes de /entretien/ ont `alt=""` (décoratives, le texte est juste à côté). C'est correct pour l'accessibilité.
- Des `alt` descriptifs sur les 3 photos de /entretien/ (« Vidange d'huile moteur sur pont élévateur », etc.) apporteraient un peu de trafic Google Images.
- **Fichiers** : `src/pages/entretien.astro`
- **Risque de casse** : aucun

### B-2. Préchargement des polices du titre
- Montserrat 900 italique (H1) et Inter 400 (texte) ne sont pas préchargées. Les précharger réduit le « saut » de police au chargement et améliore un peu le LCP sur mobile.
- **Fichier** : `src/layouts/Base.astro` (2 balises `<link rel="preload" as="font">`)
- **Risque de casse** : faible (aucun effet visuel ; à vérifier : pas de double téléchargement)

### B-3. Manifest web
- Ajouter `public/site.webmanifest` (nom, couleurs, icônes) et la balise `<link rel="manifest">`.
- **Risque de casse** : aucun

### B-4. Données structurées `WebSite`
- Ajouter un bloc `WebSite` (nom du site, URL) sur l'accueil. Ça aide Google à afficher « Garage RNP » comme nom du site dans les résultats.
- **Fichier** : `src/pages/index.astro`
- **Risque de casse** : aucun

### B-5. Compléments Open Graph
- Ajouter `og:image:width`, `og:image:height` et `og:image:alt` (affichage plus rapide sur WhatsApp et Facebook).
- **Fichier** : `src/layouts/Base.astro`
- **Risque de casse** : aucun

### B-6. Date de mise à jour dans le sitemap
- Ajouter `lastmod` aux URL (option de `@astrojs/sitemap`, déjà installé).
- **Fichier** : `astro.config.mjs`
- **Risque de casse** : aucun

### B-7. FAQ visible + JSON-LD `FAQPage` (contenu à valider)
- Une petite FAQ sur /pneus/ répondrait aux recherches longues : « Montez-vous des pneus achetés sur Internet ? », « Faut-il un rendez-vous ? », « Combien coûte un montage ? ».
- C'est du **nouveau texte visible**, donc uniquement avec ton accord. Les réponses doivent venir du garage.
- **Risque de casse** : à vérifier (nouvelle section, style existant réutilisé)

## Placeholders [À COMPLÉTER]

1. Domaine définitif du site (C-1)
2. Latitude / longitude exactes du garage (I-3)
3. URL de la fiche Google Business Profile (I-3)
4. Validation de la liste des communes desservies (I-2)
5. Validation du texte « hébergeur » des pages légales (C-2)

## Proposition d'ordre des lots (après validation)

1. **Lot 1 — meta** : titres et descriptions (I-1), canonical de la 404 (I-4), compléments OG (B-5)
2. **Lot 2 — données structurées** : `areaServed`, `geo`, `sameAs`, `image` (I-2, I-3), `WebSite` (B-4)
3. **Lot 3 — pages légales** : hébergeur Cloudflare (C-2), après validation du texte
4. **Lot 4 — images et performance** : `alt` (B-1), préchargement des polices (B-2), manifest (B-3), `lastmod` (B-6)
5. **Optionnel** : FAQ (B-7), H1 de l'accueil
