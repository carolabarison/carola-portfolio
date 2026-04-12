# Carola Barison — Art Portfolio

A modern, bilingual (EN / ES) art portfolio built with **Svelte 5** + **SvelteKit** + **Tailwind CSS**.

---

## Features

- **Portfolio page** — masonry image grid; click any image to reveal its title and description.
- **About page** — full-bleed photo beside a bio text.
- **Bilingual** — switch between English and Spanish with one click; preference is remembered.
- **Static output** — deployed to GitHub Pages via GitHub Actions (zero server cost).
- **Docker** — one-command local development and production preview.

---

## Content structure

All artwork lives in `src/content/`. Just add files — the site discovers them automatically.

```
src/content/
├── portfolio/
│   ├── 01-work-title.jpg          # image (jpg, png, webp, svg …)
│   ├── 01-work-title.en.md        # English description
│   └── 01-work-title.es.md        # Spanish description
└── about/
    ├── profile.jpg                 # your photo
    ├── en.md                       # English bio
    └── es.md                       # Spanish bio
```

### Portfolio markdown format

```markdown
---
title: "My Painting"
year: "2023"
medium: "Oil on canvas · 80×100 cm"
---
A short description of the piece.
```

### About markdown format

```markdown
---
name: "Carola Barison"
role: "Visual Artist"
---
Your bio text here. Markdown is fully supported.
```

> **Sorting** — portfolio items are sorted alphabetically by filename. Prefix filenames with numbers (`01-`, `02-`, …) to control display order.

---

## Local development

### With Docker (recommended)

```bash
docker compose up dev
# → open http://localhost:5173
```

Production preview:

```bash
docker compose --profile preview up preview
# → open http://localhost:8080
```

### Without Docker

```bash
npm install
npm run dev
```

### Optional debug overlay

To show large ordering numbers on top of portfolio images (based on filename prefix like `01-...`), set:

```bash
PUBLIC_SHOW_PORTFOLIO_IMAGE_NUMBERS=true
```

You can copy `.env.example` to `.env` and change the value there for local development.

Set it back to `false` (or remove it) to hide the numbers.

---

## Image optimization

When adding new images (`.jpg`, `.jpeg`, `.png`, `.pdf`, etc.) to `src/content/`, run the optimization script to convert them to WebP:

```bash
./scripts/optimize-images.sh        # convert & resize all images
./scripts/optimize-images.sh --dry  # preview changes without converting
```

Portfolio images are resized to a max width of **1200 px**, about images to **800 px**. For PDFs, the first page is rendered before conversion. Originals are deleted after successful conversion. Requires `sharp-cli` (`npx` will auto-install it). For PDF inputs, install `poppler-utils` so `pdftoppm` is available.

## Thumbnail strategy (container-generated)

- Keep only full-size images in `src/content/portfolio/` under version control.
- Thumbnails are generated automatically inside Docker builds into `src/content/portfolio/.thumbs/`.
- The `.thumbs` folder is gitignored, so generated files are not committed.
- The portfolio grid uses thumbnails; the modal uses the full-size image.

Commands:

```bash
npm run generate:thumbs     # optional local thumbnail generation
npm run build:container     # generate thumbs then build
```

---

## Deploying to GitHub Pages

1. Create or rename the GitHub repository to `carolabarison.github.io` (required for root-domain user site).
2. Push this code to that repository.
3. Go to **Settings → Pages** and set the source to **GitHub Actions**.
4. Every push to `main` will build and deploy automatically.

Live URL (user site): `https://carolabarison.github.io/`

If you deploy from any other repository name, GitHub Pages serves it as a project site at:
`https://carolabarison.github.io/<repo-name>/`

---

## Tech stack

| Tool | Version |
|---|---|
| Svelte | 5 |
| SvelteKit | 2 |
| Tailwind CSS | 3 |
| adapter-static | 3 |
| marked | 15 |
