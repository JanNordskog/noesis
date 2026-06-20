# Noēsis — the free IQ test that's actually free

A genuinely free, beautifully designed, culture-fair IQ test. **No sign-up, no
paywall, instant full results.** This monorepo holds two independently
deployable editions:

| App | Path | Language | Suggested domain |
|-----|------|----------|------------------|
| 🇬🇧 English | [`en/`](./en) | `en` | `noesis-iq.com` |
| 🇳🇴 Norwegian (Bokmål) | [`no/`](./no) | `nb` | `noesis-iq.no` |

Both are built with **Next.js + TypeScript + Tailwind**, fully static-rendered,
with hand-built SVG questions, an honest deviation-IQ scoring engine
(guessing-corrected, with a confidence interval), and SEO baked in (metadata,
JSON-LD, sitemap, OG images). See each app's own `README.md` and `PLAN.md` for
the research and design rationale.

## Features

- 30 culture-fair questions across 5 reasoning types (abstract matrices, number
  series, verbal, logic, spatial).
- Scored entirely in the browser — no backend, no tracking, no data leaves the
  device. Progress + timer survive page reloads (sessionStorage).
- Full keyboard support (A–D / 1–4 to answer, ←/→ to navigate) and a11y.
- Deviation IQ (mean 100, SD 15) with guessing correction and a likely-range
  confidence band.

## Develop

```bash
cd en   # or: cd no
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
cd en && npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` to your production domain so canonical links,
sitemap, and Open Graph tags are correct.

## Docker

Each app ships a multi-stage `Dockerfile` (Next.js standalone output).

```bash
# English edition
docker build -t noesis-en ./en
docker run -p 3000:3000 noesis-en

# Norwegian edition
docker build -t noesis-no ./no
docker run -p 3001:3000 noesis-no
```

## Deploy

Zero-config on **Vercel** (point it at `en/` or `no/` as the root), any Node
host (`npm run build && npm start`), or the Docker images above.

> A note on accuracy: this is a free screening test for curiosity and
> self-insight — not a clinically administered, individually-normed assessment.
> Each app's methodology page says so plainly.
