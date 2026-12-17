# 蔡言 · Portfolio

Personal portfolio for 蔡言 — UXUI designer & creative developer.

Live: [caiyan.xyz](https://caiyan.xyz)

## Stack

- Next.js 16 (App Router) · TypeScript · Tailwind v4
- GSAP + `@gsap/react` · Swiper · Lenis
- Static export deployed to GitHub Pages via GitHub Actions

## Develop

```bash
npm install
npm run dev      # dev server on localhost:3000
npm run build    # static export to ./out
npm run start    # preview ./out locally
```

## Asset tooling

```bash
npm run images         # pre-compress new PNG thumbnails to WebP
npm run subset-fonts   # regenerate subsetted PingFang WOFF2s
```

`subset-fonts` requires the PingFang TTF sources in `./fonts-src/` (gitignored) plus `pip install fonttools brotli`. Run it after adding new Chinese copy so the WOFF2s cover the new glyphs.

## Deploy

Pushing to the `static-export` branch triggers `.github/workflows/deploy.yml`, which builds the static export and publishes `./out` to GitHub Pages at `caiyan.xyz`.
