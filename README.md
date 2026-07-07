# VisiBoost 📡

**Votre entreprise, visible partout — en un seul geste.**

VisiBoost est une machine de diffusion : une entreprise entre ses informations **une seule fois**, et l'outil génère tout ce qu'il faut pour la rendre visible sur l'ensemble du web — moteurs de recherche, annuaires, plateformes d'avis et réseaux sociaux.

## ✨ Fonctionnalités

- **🪄 Remplissage magique** — entrez l'URL de votre site : VisiBoost le lit (métadonnées, JSON-LD, liens) et pré-remplit tout le profil — nom, slogan, description, contacts, adresse, réseaux sociaux. Via proxys CORS publics, 100% navigateur.
- **Profil unique** — formulaire en 3 étapes (identité, coordonnées, réseaux), sauvegardé localement dans le navigateur. Aucun compte requis.
- **Kit de diffusion généré automatiquement** :
  - Descriptions officielles en 3 longueurs (annuaire / fiche / page À propos)
  - Bios optimisées pour Instagram, X, LinkedIn, Google Business (avec limites de caractères)
  - 5 posts prêts à publier + banque de hashtags
  - Données structurées JSON-LD (Schema.org `LocalBusiness`) à coller dans le site
  - Fiche NAP standardisée (cohérence = SEO local)
  - Pitch éclair et signature courriel
- **Centre de diffusion — 45+ plateformes** :
  - Chaque plateforme avec **lien direct vers sa page d'inscription** (Google Business, Bing Places, Apple Business Connect, PagesJaunes, Trustpilot, Crunchbase, Product Hunt…)
  - Filtres par catégorie (essentiels, social, avis, annuaires, local, tech)
  - Recommandations personnalisées selon la catégorie d'entreprise
  - Suivi de statut par plateforme : À faire → Soumis → En ligne → Ignoré
  - **Score de visibilité /100** pondéré par l'impact de chaque plateforme

## 🏗️ Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router 7

100% côté client pour l'instant : les données vivent dans `localStorage`, aucun backend requis. L'app se déploie sur n'importe quel hébergement statique (Vercel, Netlify, GitHub Pages…).

## 🚀 Développement

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## 📁 Structure

```
src/
├── pages/           # Home (landing), Profil (formulaire), Kit, Diffusion
├── components/      # CopyBlock (bloc copiable avec compteur de caractères)
├── data/
│   └── platforms.ts # Les 45+ plateformes de diffusion (liens, impact, région)
└── lib/
    ├── types.ts     # BusinessProfile, Platform, statuts
    ├── generator.ts # Moteur de génération du kit de diffusion
    └── storage.ts   # Persistance localStorage
```

## 🗺️ Feuille de route

- [ ] Génération IA des descriptions et posts (au lieu des gabarits)
- [ ] Comptes utilisateurs + sauvegarde cloud (multi-appareils)
- [ ] Rappels automatiques (« 12 plateformes restantes cette semaine »)
- [ ] Vérification automatique de présence (scan du web pour détecter les fiches existantes)
- [ ] Version anglaise (i18n)
- [ ] Page publique par entreprise (mini-fiche SEO hébergée par VisiBoost)

## 📄 Licence

MIT
