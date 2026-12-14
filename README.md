# Site Web Officiel — JCI Grombalia (Jeune Chambre Internationale de Grombalia)

Site web institutionnel **100 % statique (Frontend uniquement)**, moderne, bilingue (**Français / Arabe avec bascule automatique LTR/RTL**) et facile à maintenir directement dans les fichiers HTML, sans backend ni base de données.

---

## 1. Architecture du projet

```text
jci-grombalia/
│
├── index.html                  # Page d'accueil (Hero, Présentation, Crédo FR/AR, Chiffres clés, Rubriques, Contact)
│
├── pages/
│   ├── historique.html         # Timeline chronologique bilingue & Présidents / Bureaux exécutifs
│   ├── recompenses.html        # Prix et distinctions avec filtres par année, catégorie et recherche
│   ├── actions.html            # Actions et projets avec filtres combinés, recherche et modale détaillée
│   └── manifestations.html     # Participation aux manifestations zonales et nationales avec filtres
│
├── css/
│   ├── style.css               # Identité visuelle JCI Grombalia (#0A0E29, #0097D7, #65C2C2, #F5B800)
│   ├── animations.css          # Animations fluides au défilement
│   └── responsive.css          # Adaptations mobile, tablette et ordinateur
│
├── js/
│   ├── main.js                 # Bilingue FR/AR (RTL), navbar, compteurs animés, lightbox, année dynamique
│   ├── filters.js              # Moteur automatique de filtrage, recherche et pagination "Charger plus"
│   ├── actions.js              # Gestion des filtres Actions et de la modale de détails
│   ├── recompenses.js          # Gestion des filtres Récompenses
│   └── manifestations.js       # Gestion des filtres Manifestations
│
├── assets/
│   └── images/
│       ├── logo/               # Logo officiel JCI Grombalia
│       ├── actions/            # Photos des actions
│       ├── recompenses/        # Photos des trophées et certificats
│       ├── manifestations/     # Photos des congrès et assises
│       └── historique/         # Photos d'archives
│
└── README.md
```

---

## 2. Lancer et héberger le site gratuitement

### En local
Ouvrez simplement `index.html` dans votre navigateur web (Chrome, Firefox, Edge, Safari) ou utilisez l'extension **Live Server** dans VS Code.

### Hébergement gratuit (GitHub Pages, Netlify, Vercel)
1. **GitHub Pages** : Créez un dépôt GitHub, déposez tous les fichiers du dossier `jci-grombalia/`, puis activez *Settings > Pages > Deploy from branch (main)*.
2. **Netlify / Vercel** : Glissez-déposez le dossier `jci-grombalia/` sur [Netlify Drop](https://app.netlify.com/drop) ou connectez votre dépôt GitHub (aucune commande de build requise).

---

## 3. Guide de maintenance manuelle (Comment ajouter du contenu)

### A. Ajouter une nouvelle Action (`pages/actions.html`)
1. Placez votre photo dans `assets/images/actions/` (ex: `mon-action.jpg`).
2. Ouvrez `pages/actions.html` et copiez-collez un bloc `<!-- ACTION ... : Début --> ... <!-- ACTION ... : Fin -->` dans `<div id="actionsGrid">`.
3. Modifiez les attributs `data-category`, `data-year`, `data-type` et les textes `data-fr` / `data-ar`.
> **Le JavaScript met automatiquement à jour les listes déroulantes de filtres et le compteur de résultats.**

### B. Ajouter une Récompense (`pages/recompenses.html`)
1. Ajoutez la photo du trophée ou certificat dans `assets/images/recompenses/`.
2. Copiez-collez un bloc `<div class="col-md-6 col-lg-4 recompense-item">` dans `#recompensesGrid`.
3. Pour mettre en valeur une récompense majeure avec une bordure dorée, ajoutez la classe `featured-award` sur `<article class="jci-card recompense-card featured-award">`.

### C. Ajouter une Manifestation (`pages/manifestations.html`)
1. Ajoutez la photo dans `assets/images/manifestations/`.
2. Copiez-collez un bloc `<div class="col-md-6 col-lg-4 manifestation-item">` dans `#manifestationsGrid` en précisant `data-year="2026"` et `data-type="Zonale"` ou `data-type="Nationale"`.

### D. Ajouter une année dans l'Historique (`pages/historique.html`)
1. Copiez-collez un bloc `<div class="timeline-item reveal-up">` dans `.timeline-wrapper` pour ajouter une étape chronologique, ou une ligne `<tr>` dans le tableau des présidents.
