# Noēsis — Free IQ Test · Product & Technical Plan

> A genuinely free, beautifully designed, culture-fair IQ test. No signup, no
> paywall, instant full results. Built to rank.

---

## 1. Research summary (what an IQ test actually is)

**Scoring model.** Real clinical tests (WAIS, Stanford-Binet) are *normed*: the
test is given to a large representative sample, and raw scores are mapped onto a
normal distribution with **mean = 100, standard deviation = 15** ("deviation
IQ"). Consequences of SD 15:

| Range | % of population | Label |
|-------|-----------------|-------|
| 85–115 | ~68% | Average |
| 70–130 | ~95% | — |
| 55–145 | ~99.7% | — |
| ≥130 | ~2.3% | "Gifted" / Mensa range |

Norms are re-calibrated every ~15 years for the **Flynn effect** (~+3 pts/decade).

**Question families** (we cover all the culture-fair ones):
1. **Abstract / Matrix reasoning** — Raven's-style 3×3 grids, the gold standard
   for *fluid intelligence* because it strips out language & learned knowledge.
2. **Number series** — infer the rule, give the next term.
3. **Verbal analogies** — A is to B as C is to ?
4. **Logical deduction** — syllogisms / constraint puzzles.
5. **Spatial reasoning** — mental rotation, odd-one-out, nets.

**Sources:** scoring & SD — whatsmyiq.org, cogn-iq.org; question types —
iqtest-free.org; Raven's matrices — cogn-iq.org/learn/tests/ravens-matrices.

## 2. Competitive analysis & our wedge

The dominant pattern among "free" IQ sites is a **scam funnel**: 40 minutes of
testing → enter email → **$19.99 paywall to see your score**, plus hidden
recurring subscriptions (documented across Trustpilot / forums). Sites that are
honest (Mensa Norway, McGill) are credible but visually dated and bare.

**Our differentiation:**
- **Actually free** — full score + per-category breakdown, instantly, no email.
- **No signup wall**, no dark-pattern subscription.
- **Distinct, premium, illustrated brand** (most rivals are ugly/ad-choked).
- **Honest methodology page** — we say plainly it's an estimate for fun &
  self-insight, not a clinical diagnosis. (Trust = SEO E-E-A-T + word of mouth.)
- **Culture-fair core** (visual matrices) so it travels across languages.

## 3. Scoring methodology (honest & defensible)

We can't norm on thousands of people, so we use a transparent, difficulty-aware
mapping and we *label it as an estimate*:

1. Each item has a **difficulty weight** (1 easy → 3 hard). Score = Σ weights of
   correct answers ÷ Σ all weights = **performance ratio p ∈ [0,1]**.
2. Map `p` to a percentile via a calibrated logistic-ish curve centred so that
   an average performance (~55–60% weighted correct under time pressure) lands
   near the 50th percentile / IQ 100.
3. Convert percentile → **deviation IQ** with the inverse normal:
   `IQ = 100 + 15 · z(percentile)`, clamped to a sane display range (55–145).
4. Show per-category sub-scores (radar) + a clear confidence disclaimer.

This is principled, reproducible, and we never over-inflate to sell anything.

## 4. Tech stack

- **Next.js 16 (App Router) + React 19 + TypeScript** — SSG for SEO, file-based
  metadata, trivial Vercel deploy.
- **Tailwind v4** — design tokens in CSS, fast iteration.
- **next/font** — Fraunces (display) + Plus Jakarta Sans (body).
- **No backend / no DB / no tracking** — test runs fully client-side; results
  computed in the browser. Keeps it free to host, fast, and privacy-friendly.
- Hand-authored **SVG questions, icons & illustrations** (no asset libraries) →
  unique look + tiny payload + perfectly themeable.

## 5. Design identity

- **Name:** Noēsis (Greek *nóēsis*, "the act of understanding / intellect").
- **Voice:** clever, warm, confident — never gatekeeping.
- **Palette:** warm paper `#FBF8F1`, ink `#171327`, violet `#6C4DF0`,
  deep grape `#241A52`, coral `#FF7A59`, mint `#16B8A6`, gold `#FFC24B`.
- **Type:** Fraunces (characterful serif headlines) + Plus Jakarta Sans (body).
- **Motif:** "the constellation mind" — nodes, orbits, mazes; soft grain;
  bold editorial headlines; chunky rounded cards with offset shadows.

## 6. SEO plan

- SSG pages, semantic HTML, fast LCP (no heavy JS on marketing pages).
- Per-route `metadata` (title/description/canonical), OpenGraph + Twitter cards.
- **JSON-LD**: `WebSite` + `Organization`, `FAQPage`, `Quiz`/`BreadcrumbList`.
- `sitemap.ts`, `robots.ts`, `manifest`, favicons, OG image.
- Keyword targets: "free iq test", "iq test no sign up", "culture fair iq test",
  "free iq test with instant results". On-page FAQ answering those queries.

## 7. Build order

1. Brand tokens, fonts, layout shell (header/footer, logo). ✅
2. SVG icon + illustration kit. 
3. Question bank (30 items) + types + scoring engine + unit sanity.
4. Test runner (intro → timed questions → results w/ radar + share).
5. Landing, Methodology, Privacy, How-it-works, FAQ.
6. SEO wiring (metadata, JSON-LD, sitemap, robots, OG).
7. Build, fix, polish, deploy notes.

## 8. Deployment (handed to user)

`npm run build` → deploy to **Vercel** (zero-config) or any Node/static host.
Set `NEXT_PUBLIC_SITE_URL` to the production domain for correct canonical/OG.
