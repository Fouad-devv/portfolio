# Folio — Portfolio de Fouad BANAN

Portfolio personnel de Fouad BANAN, élève ingénieur en Transformation Digitale Industrielle à l'ENSA Béni Mellal. Développeur full-stack spécialisé React, Spring Boot, FastAPI et intégration LLM.

🔗 **[fouad-banan.vercel.app](https://fouad-banan.vercel.app)**

---

## Stack technique

| Couche | Technologie |
|---|---|
| Framework | Vite 8 + React 19 + TypeScript 6 (strict) |
| Style | Tailwind CSS v4 (via plugin Vite) |
| Animation | Motion (`motion/react`) |
| Routing | React Router v7 |
| Polices | Bricolage Grotesque · Manrope · JetBrains Mono (variable) |
| Icônes | lucide-react |
| Déploiement | Vercel |

---

## Structure du projet

```
src/
├── app/
│   ├── providers/      # ThemeProvider, LangProvider
│   ├── router.tsx      # Routage avec lazy loading
│   └── RootLayout.tsx  # Layout global avec animations de page
├── components/
│   ├── background/     # Aurora + ParticleCanvas
│   ├── layout/         # Navbar, Footer, MobileMenu
│   └── ux/             # IntroAnimation, CustomCursor, ScrollProgress
├── data/               # profile, projects, experience, education, skills
├── features/
│   ├── home/           # Hero, FeaturedProjects, TechMarquee, CTA
│   ├── projects/       # ProjectsPage, ProjectDetailPage, ArchDiagram
│   ├── parcours/       # Timeline expérience + formation + compétences
│   ├── contact/        # ContactPage avec copy-to-clipboard
│   └── NotFoundPage    # 404
├── hooks/              # useScrolled, useLang
└── styles/
    └── globals.css     # Design tokens, thèmes, polices
```

---

## Développement local

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Vérification TypeScript
npm run typecheck

# Linting
npm run lint

# Build de production
npm run build
```

---

## Fonctionnalités

- **Thème clair / sombre** avec détection système et persistance locale
- **Bilingue FR / EN** avec commutateur dans la navigation
- **Animations** : aurora, particules interactives, curseur personnalisé, barre de progression, intro au chargement
- **11 projets** avec fiches de cas d'usage et diagrammes d'architecture
- **Timeline** expérience + formation + compétences
- **Page contact** avec copie en un clic
- **Code splitting** par route via `React.lazy`
- **SEO** : Open Graph, sitemap.xml, robots.txt
- **Accessibilité** : focus visible, lien d'évitement, `prefers-reduced-motion`

---

## Déploiement

Le projet est configuré pour Vercel avec réécriture SPA (`vercel.json`).

```bash
# Build
npm run build

# Aperçu local
npm run preview
```

---

## Licence

Code source sous licence MIT. Contenu (textes, projets, CV) © Fouad BANAN — tous droits réservés.
