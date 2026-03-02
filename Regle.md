# Règles du projet SIRAC

Il faut coder proprement et respecter les bonnes règles de codage.

## Structure du projet

- **Racine** : pages HTML (`index.html`, `a-propos.html`, `produit.html`, `contact.html`). Les URLs restent simples (ex. `/index.html`, `/a-propos.html`).
- **assets/images/** : images du site (`logo.png`, `logo-papier.png`, `fondateur.png`, `cafe-moulu-250g.png`).
- **css/main.css** : feuille de styles partagée (base, carousel, animations au scroll, hero, gold-gradient). Chaque page l’inclut via `<link rel="stylesheet" href="css/main.css">`.
- **js/main.js** : script partagé (Intersection Observer pour les éléments `.animate-on-scroll`). Inclus avec `<script src="js/main.js" defer></script>` sur les pages qui en ont besoin (index, a-propos, produit). La page contact ne charge pas ce script.
- **Config Tailwind** : une seule config commune, en bloc `<script id="tailwind-config">` dans le `<head>` de chaque page (sans outil de build). Elle inclut les couleurs `primary`, `background-light`, `background-dark`, `surface-dark`, `accent-dark` et la font `display` (Work Sans). Pour éviter les dérives, garder ce bloc identique sur toutes les pages.
- **Material Symbols** : une seule inclusion par page (`Material+Symbols+Outlined:wght,FILL@100..700,0..1`).

## Conventions

- Liens internes : utiliser `a-propos.html` (avec tiret), jamais `a propos.html`.
- Chemins des images : toujours `assets/images/nom-fichier.png`.
- Indentation : 4 espaces recommandés pour les nouveaux blocs HTML/CSS/JS.
