# ppereira.dev

Personal website of Paulo Pereira, PhD: [ppereira.dev](https://ppereira.dev).

Static multi-page site built with [Astro](https://astro.build) (no client-side framework, zero JavaScript shipped by default) and deployed to GitHub Pages.

## Content

All content lives in two files, so updating the site rarely means touching the pages:

- `src/data/profile.ts`: bio, links, experience, education, skills, certifications and projects
- `src/data/publications.json`: publications (journal, conference, chapter)

Pages are in `src/pages/` (`/`, `/about`, `/resume`, `/projects`, `/publications`, `/contact`), the shared layout in `src/layouts/Base.astro` and the styles in `src/styles/global.css`.

## Running locally

Requires Node.js 22.23+ (or Docker).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview
```

With Docker:

```bash
docker compose up --build   # http://localhost:4321
```

## Deploy

Every push to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to the `gh-pages` branch (served by GitHub Pages with the `ppereira.dev` custom domain). Dependabot opens monthly PRs to keep dependencies up to date.
