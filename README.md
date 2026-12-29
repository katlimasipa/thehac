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

The supplied artwork is preserved in `brand/source`. The 1600 × 600 header master, footer wordmark, reversed wordmarks and crest favicon are in `public`. With Pillow installed, run `python scripts/prepare-brand-assets.py` to regenerate the web assets.

## Photography

The hero uses [Windows of an Office Building](https://www.pexels.com/photo/windows-of-an-office-building-17131943/) by Egor Komarov under the [Pexels license](https://www.pexels.com/license/). The original is in `brand/source/office-building.jpg`. The site crops and lightly tones the photograph in CSS.

See [DESIGN.md](DESIGN.md) for the visual system.
