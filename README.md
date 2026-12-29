# Havenworth & Co.

The website for Havenworth And Company, a South African accounting and business services firm. Built with React, TypeScript, Vite and React Router.

## Run locally

```sh
npm ci
npm run dev
```

Open the address printed by Vite.

## Check and build

```sh
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npm run build
npm run preview
```

The production site is written to `dist`. Configure the hosting provider to serve `index.html` for unknown paths so client-side routes work on refresh.

## Enquiries

The contact form prepares a message in the visitor's email application. It uses the business email address already present in the site. No submission service is configured.

## Brand assets

The header logo is a transparent 1600 × 600 SVG in `public/havenworth-header.svg`. The dark-background version is `public/havenworth-header-dark.svg`. The cropped footer wordmark and favicon are `public/havenworth-footer.svg` and `public/favicon.svg`.

The original geometric illustration is in `public/structure-study.svg`. Regenerate it with `python scripts/generate-structure.py`. The wordmark generator requires Windows PowerShell and Segoe UI. Run `./scripts/generate-wordmark.ps1 -Repo (Get-Location).Path` from the repository root.

See [DESIGN.md](DESIGN.md) for the visual system.
