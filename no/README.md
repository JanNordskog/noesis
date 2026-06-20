# Noēsis — Gratis IQ-test (norsk utgave / Norwegian edition)

> 🇳🇴 This is the **Norwegian (Bokmål)** edition of Noēsis, targeting a
> Norwegian audience: `lang="nb"`, Norwegian copy and SEO keywords (`gratis iq
> test`, `iq test på nett`, …), `og:locale=nb_NO`, and natively-authored
> Norwegian verbal/logic questions. The English edition lives in `../noesis-iq`.
> Deploy this one on a `.no` domain (e.g. `noesis-iq.no`).
>
> **hreflang (recommended):** once both editions are live, add reciprocal
> `hreflang` alternates (`nb` ↔ `en` + `x-default`) so Google serves the right
> language. Easiest is `alternates.languages` in each `layout.tsx` metadata.

A genuinely free, beautifully designed, culture-fair IQ test. **No sign-up, no
paywall, instant full results.** Built with Next.js + TypeScript + Tailwind and
designed to rank (SSG, structured data, sitemap, OG images).

See [`PLAN.md`](./PLAN.md) for the full research, scoring methodology, and design
rationale.

## Features

- **30-question test** across 5 reasoning types — abstract/matrix (Raven's-style
  visual), number series, verbal analogies, logical deduction, spatial.
- **Hand-built SVG questions** — a small glyph engine renders genuine, rule-based
  matrices and spatial items (no image assets, fully themeable).
- **Honest deviation-IQ scoring** (mean 100, SD 15) computed entirely in the
  browser, with a bell-curve placement, category radar, and per-question
  explanations.
- **Distinct brand** — Fraunces + Plus Jakarta Sans, custom illustrations,
  icons, and a constellation-mind motif.
- **SEO ready** — per-route metadata, OpenGraph + Twitter cards, dynamic OG
  image, `WebSite`/`Organization`/`FAQPage`/`Quiz`/`Breadcrumb` JSON-LD,
  `sitemap.xml`, `robots.txt`, web manifest.
- **Private by design** — no backend, no database, no account; answers never
  leave the device.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Configuration

Set the production URL so canonical links, sitemap, and OG tags are correct:

```bash
# .env (or your host's env settings)
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Deploy

Zero-config on **Vercel**: push the repo, import it, set `NEXT_PUBLIC_SITE_URL`,
deploy. It also runs on any Node host (`npm run build && npm start`) or behind a
reverse proxy. Every route is statically prerendered, so it's fast and cheap to
host.

After deploying, submit `https://your-domain.com/sitemap.xml` in Google Search
Console.

## Project structure

```
src/
  app/                # routes: / , /test, /how-it-works, /methodology, /faq, /privacy
                      # + sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icon.svg
  components/
    brand/            # Logo, custom icons, illustrations
    seo/              # JSON-LD helpers
    test/             # Glyph engine, Stem, TestRunner, Radar, BellCurve, ResultView
    ui/               # Button
  lib/                # questions, scoring, categories, faq, site config, types
```

## A note on accuracy

This is a free screening test for curiosity and self-insight — not a clinically
administered, individually-normed assessment. The methodology page says so
plainly. Please keep that framing if you adapt it.
