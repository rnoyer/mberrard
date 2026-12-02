# Mireille Berrard: website

Static [Astro](https://astro.build) rebuild of [mireilleberrard.com](https://www.mireilleberrard.com).
It keeps the original look and the original `page.html` URLs.

## Commands

| Command            | Action                                                   |
| ------------------ | -------------------------------------------------------- |
| `npm install`      | Install dependencies                                     |
| `npm run dev`      | Dev server at `http://localhost:4321`                    |
| `npm test`         | Run the test suite (Vitest + Astro Container API)        |
| `npm run build`    | Type-check (`astro check`) and build the site to `dist/` |
| `npm run preview`  | Serve the built site                                     |

## Adding content

### A new exhibition year

Create one Markdown file per year in `src/content/expositions/posthumes/` (or `personnelles/`),
named after the year, e.g. `src/content/expositions/posthumes/2027.md`:

```md
---
categorie: posthume # or: personnelle
annee: 2027 # several years on one row: [1986, 1987]
---

- Galerie du Tilleul, cité historique de Vence (du 15/3 au 15/11)
- Espace Miramar, Cannes (du 12 au 20 Avril)
```

One list item (`- ...`) per exhibition. Rows are sorted automatically, most recent first.
The personal-exhibitions table is shown on both the home page and the Expositions page.

### A new article

1. If the article links to a poster, put the file (PDF or image) in **`src/assets/pdf/`**.
2. Create `src/content/articles/<year>-<month>-<short-name>.md`:

```md
---
title: "Salon d'automne"
subtitle: 'Optional second line of the title'
date: 2027-10-07 # used for ordering, most recent first
document: affiche-salon-2027.pdf # optional, a file name from src/assets/pdf/
---

Exposition du 7 au 14 octobre 2027.
```

The build fails with a clear message if `document` names a file that does not exist.

### A new painting or book in a gallery

Put the full-size image in `src/assets/galeries/<huiles|gouaches|livres>/` and add an entry to
`src/data/galeries.ts`. Thumbnails and enlarged versions are generated at build time.

## Project structure

```text
src/
├── assets/            design images, photos, gallery images, pdf/ (posters)
├── components/        SideMenu, SiteFooter, ExpositionsTable, ArticleEntry, GalleryGrid, Lightbox, FacebookBox
├── content/           expositions/ and articles/ (Markdown, one file per entry)
├── content.config.ts  collection schemas
├── data/              galleries, navigation, site constants
├── layouts/           BaseLayout (header, menu, footer)
├── lib/               sorting and resolving helpers (unit-tested)
├── pages/             one .astro file per page → page.html
└── styles/global.css
tests/                 unit, component and content-integrity tests
```

## Changes from the original site

- Highslide is replaced by a native `<dialog>` lightbox with previous/next buttons and keyboard support.
- The dead Facebook "likebox" is replaced by the current Facebook Page plugin, loaded lazily.
- The old Google Analytics tag (Universal Analytics, retired) is removed.
- The catalogue order form opens the visitor's e-mail client (`mailto:`): a static site cannot run the old `formulaire.php`.
- The layout adapts to small screens.
