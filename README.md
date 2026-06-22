# CV Interactif — Ndeye Asta Ngom

Projet réalisé dans le cadre du module **Développement Web** — Licence 2 Informatique  
Université IBA Der Thiam de Thiès

---

## Description

CV interactif en ligne conçu avec les technologies fondamentales du développement front-end :
**HTML5**, **CSS3** et **JavaScript Vanilla** (sans framework ni bibliothèque JS externe).

---

## Fonctionnalités

- **Mode sombre / clair** — bascule avec sauvegarde du choix dans `localStorage`
- **Menu hamburger** — navigation mobile avec ouverture/fermeture fluide
- **Smooth scroll** — défilement fluide vers les sections via la navigation
- **Barres de compétences animées** — animation déclenchée par `IntersectionObserver` à l'entrée dans le viewport
- **Révélation au scroll** — les sections apparaissent progressivement au défilement
- **Formulaire de contact** — validation côté client (champs vides, format e-mail)
- **Bouton « Retour en haut »** — apparaît après 300px de défilement
- **Navigation active** — le lien correspondant à la section visible est mis en surbrillance
- **Effet ripple** — ondulation au clic sur les cartes projet
- **Tooltips** — description au survol des tags technologiques
- **Design responsive** — adapté aux écrans mobile, tablette et desktop

---

## Technologies utilisées

| Technologie       | Usage                              |
|-------------------|------------------------------------|
| HTML5 sémantique  | Structure de la page               |
| CSS3 / Flexbox / Grid | Mise en page et design         |
| CSS Custom Properties | Variables de thème            |
| JavaScript Vanilla | Interactivité et animations       |
| Font Awesome 6    | Icônes vectorielles                |
| Google Fonts (Outfit + Playfair Display) | Typographie    |
| IntersectionObserver API | Animations au scroll       |
| localStorage      | Persistance du thème choisi        |

---

## Structure du projet

```
mon-cv/
├── index.html          ← Page principale (structure sémantique)
├── css/
│   └── style.css       ← Styles, thèmes, responsive (aucun style en ligne)
├── js/
│   └── script.js       ← Toute l'interactivité (JS pur, commenté)
├── images/
│   └── photo-profil.jpg ← Photo de profil
└── README.md           ← Ce fichier
```

---

## Ouverture du projet

1. Télécharger et décompresser l'archive `mon-cv.zip`
2. Ouvrir le dossier `mon-cv/`
3. Double-cliquer sur `index.html` pour l'ouvrir dans un navigateur

> **Recommandé :** Utiliser un serveur local (ex: extension Live Server de VS Code) pour un rendu optimal des polices Google Fonts.

---

## Navigateurs testés

- Google Chrome (recommandé)
- Mozilla Firefox
- Microsoft Edge

---

## Auteure

**Ndeye Asta Ngom**  
Étudiante en Licence 2 Génie Informatique — Université IBA Der Thiam de Thiès  
📧 ngomndeyeasta@gmail.com  
📱 78 198 32 05  
🐙 [github.com/ndeyeastangom](https://github.com/ndeyeastangom)
