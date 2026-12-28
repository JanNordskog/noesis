// One drawing per self-assessment, as plain SVG so pages and share images use the same source.
// Identical in every language edition: no text in the drawings.
import type { QuotientKey } from "./quotient-score";

const INK = "#171327", PAPER = "#fbf8f1", VIOLET = "#6c4df0", GRAPE = "#241a52", CORAL = "#ff7a59", MINT = "#16b8a6", GOLD = "#ffc24b";

const HEART = "M0 14C-20 1-17-15-8-15-3-15 0-11 0-8 0-11 3-15 8-15 17-15 20 1 0 14Z";

/** Background colour of the panel, and the drawing in a 240 x 180 box. */
export const ART: Record<QuotientKey, { panel: string; svg: string }> = {
  // A face that is both glad and worried, with sun and rain.
  eq: {
    panel: "#ffdfd5",
    svg: `
<g class="animate-float"><circle cx="48" cy="46" r="15" fill="${GOLD}"/><path d="M48 21v-8M48 79v-8M23 46h-8M81 46h-8M30 28l-6-6M66 28l6-6M30 64l-6 6" /></g>
<g><path d="M179 58c-12 0-13-17-1-18 2-14 23-15 26-2 13-1 14 20 1 20Z" fill="${PAPER}"/><path d="M181 70l-4 9M193 70l-4 9M205 70l-4 9" stroke="${VIOLET}"/></g>
<path d="M120 38a56 56 0 0 0 0 112Z" fill="${GOLD}"/><path d="M120 38a56 56 0 0 1 0 112Z" fill="${VIOLET}"/>
<path d="M120 38v112" stroke-dasharray="2 8"/>
<circle cx="99" cy="84" r="5" fill="${INK}" stroke="none"/><circle cx="141" cy="84" r="5" fill="${PAPER}" stroke="none"/>
<path d="M131 70c6-6 13-6 19-2" stroke="${PAPER}"/><path d="M89 71c5-5 11-6 17-3"/>
<path d="M92 108c6 13 18 17 28 13"/><path d="M120 121c8-4 17-5 27 2" stroke="${PAPER}"/>
<g transform="translate(62 138) rotate(-14) scale(1.1)"><path d="${HEART}" fill="${CORAL}"/></g>`,
  },
  // Three people talking, one of them brought into the group.
  sq: {
    panel: "#d0efeb",
    svg: `
<g class="animate-float"><path d="M44 24h54a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10H78l-12 13V62H44a10 10 0 0 1-10-10V34a10 10 0 0 1 10-10Z" fill="${PAPER}"/><path d="M50 38h42M50 49h26" stroke="${VIOLET}"/></g>
<path d="M150 34h42a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10h-10v12l-13-12h-19a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10Z" fill="${GOLD}"/><g fill="${INK}" stroke="none"><circle cx="158" cy="51" r="3.5"/><circle cx="171" cy="51" r="3.5"/><circle cx="184" cy="51" r="3.5"/></g>
<path d="M26 164c0-30 14-42 34-42s34 12 34 42Z" fill="${CORAL}"/><circle cx="60" cy="103" r="18" fill="${PAPER}"/>
<path d="M146 164c0-30 14-42 34-42s34 12 34 42Z" fill="${MINT}"/><circle cx="180" cy="103" r="18" fill="${PAPER}"/>
<path d="M82 164c0-36 16-50 38-50s38 14 38 50Z" fill="${VIOLET}"/><circle cx="120" cy="96" r="20" fill="${PAPER}"/>
<path d="M112 99c4 6 12 6 16 0"/><path d="M53 105c4 5 10 5 14 0M173 105c4 5 10 5 14 0"/>
<path d="M14 164h212"/>`,
  },
  // A path that dips before it reaches the flag.
  aq: {
    panel: "#ffebc2",
    svg: `
<circle cx="52" cy="48" r="19" fill="${CORAL}"/>
<path d="M8 164 58 88l36 42 52-86 86 120Z" fill="${GRAPE}"/><path d="M146 44l-19 32 13 7 9-8 11 9 9-10Z" fill="${PAPER}"/>
<path d="M58 88l-15 18 10 4 7-6 8 5 5-4Z" fill="${PAPER}"/>
<path d="M22 156c18-4 24-26 38-24s16 26 40 20 18-42 34-44 14-26 12-44" stroke="${GOLD}" stroke-width="4" stroke-dasharray="1 10"/>
<path d="M146 44V12"/><g class="animate-float"><path d="M146 12c12-6 18 6 32 0v17c-14 6-20-6-32 0Z" fill="${CORAL}"/></g>
<circle cx="22" cy="156" r="7" fill="${MINT}"/>
<path d="M196 40c-9 0-9-12 0-12 2-10 17-10 19 0 9 0 9 12 0 12Z" fill="${PAPER}"/>
<path d="M84 164c1-13 9-18 18-16s13 8 12 16Z" fill="${VIOLET}"/>
<path d="M4 164h232"/>`,
  },
  // Scales weighing a heart against a coin.
  mq: {
    panel: "#e0d8fd",
    svg: `
<path d="M120 34v118" stroke-width="5"/><path d="M86 164c0-8 8-13 34-13s34 5 34 13Z" fill="${GRAPE}"/>
<g transform="rotate(-7 120 48)"><path d="M52 48h136" stroke-width="5"/><circle cx="52" cy="48" r="4" fill="${INK}"/><circle cx="188" cy="48" r="4" fill="${INK}"/></g>
<circle cx="120" cy="46" r="11" fill="${GOLD}"/>
<path d="M53 56 27 114M53 56l26 58"/><path d="M20 114h66c-3 18-15 25-33 25s-30-7-33-25Z" fill="${CORAL}"/>
<path d="M187 40l-26 58M187 40l26 58"/><path d="M154 98h66c-3 18-15 25-33 25s-30-7-33-25Z" fill="${MINT}"/>
<g transform="translate(53 97) scale(1.15)"><path d="${HEART}" fill="${PAPER}"/></g>
<circle cx="187" cy="82" r="13" fill="${GOLD}"/><circle cx="187" cy="82" r="6" stroke-width="2"/>
<g class="animate-float"><path d="M120 6l3.5 7.5 8 1-6 5.5 1.5 8-7-4-7 4 1.5-8-6-5.5 8-1Z" fill="${VIOLET}"/></g>
<path d="M30 164h180"/>`,
  },
  // Someone sitting still, with the pulse behind and the moon above.
  pq: {
    panel: "#e2f0cd",
    svg: `
<path d="M4 98h42l9-20 14 42 12-32 7 10h14" stroke="${CORAL}" stroke-width="4"/><path d="M138 98h14l7-10 12 32 14-42 9 20h42" stroke="${CORAL}" stroke-width="4"/>
<g class="animate-float"><path d="M52 18a20 20 0 1 0 19 30 17 17 0 0 1-19-30Z" fill="${GOLD}"/></g>
<path d="M190 26h13l-13 15h13M210 14h9l-9 11h9" stroke="${VIOLET}"/>
<path d="M58 158c0-15 22-24 62-24s62 9 62 24c0 9-18 9-62 9s-62 0-62-9Z" fill="${VIOLET}"/>
<path d="M98 80c-8 2-13 8-15 18l-13 38 11 4 16-26ZM142 80c8 2 13 8 15 18l13 38-11 4-16-26Z" fill="${MINT}"/>
<path d="M96 82c14-8 34-8 48 0l-2 64H98Z" fill="${MINT}"/>
<path d="M76 151c20 8 38 8 52 0M164 151c-18 6-30 6-40 3" stroke="${PAPER}"/>
<circle cx="120" cy="50" r="22" fill="${PAPER}"/><path d="M107 52c2 3 6 3 8 0M125 52c2 3 6 3 8 0M114 61c4 3 8 3 12 0"/><path d="M99 44c4-20 38-20 42 0-14 1-28-2-32-9-1 5-5 8-10 9Z" fill="${GRAPE}"/>
<g transform="translate(120 104) scale(.8)"><path d="${HEART}" fill="${CORAL}"/></g>
<path d="M20 167h200"/>`,
  },
  // A screen with a circuit on it, a gear and a cursor.
  tq: {
    panel: "#d5e3fb",
    svg: `
<path d="M50 30h140a10 10 0 0 1 10 10v88H40V40a10 10 0 0 1 10-10Z" fill="${GRAPE}"/><path d="M52 42h136v74H52Z" fill="${PAPER}"/>
<path d="M22 128h196l-8 22a8 8 0 0 1-8 6H38a8 8 0 0 1-8-6Z" fill="${GOLD}"/><path d="M102 128h36l-4 9h-28Z" fill="${PAPER}"/>
<path d="M66 98h20l14-20h22M66 60h30l10 18M100 78" stroke="${VIOLET}"/><circle cx="66" cy="98" r="6" fill="${CORAL}"/><circle cx="66" cy="60" r="6" fill="${MINT}"/><circle cx="122" cy="78" r="6" fill="${GOLD}"/>
<path d="M140 60h34M140 72h22" stroke="${GRAPE}"/>
<g transform="translate(186 49)"><g class="animate-spin-slow"><g transform="translate(0 -5)"><path d="M-5-31H5l2 9 7 3 8-5 7 7-5 8 3 7 9 2V10l-9 2-3 7 5 8-7 7-8-5-7 3-2 9H-5l-2-9-7-3-8 5-7-7 5-8-3-7-9-2V0l9-2 3-7-5-8 7-7 8 5 7-3Z" fill="${CORAL}"/><circle cx="0" cy="5" r="9" fill="${PAPER}"/></g></g></g>
<g class="animate-float"><path d="M148 88l28 11-12 5-5 12Z" fill="${VIOLET}"/></g>
<path d="M10 156h220"/>`,
  },
};

const openTag = (extra: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${extra}>`;

export const artMarkup = (key: QuotientKey) => `${openTag('width="100%" height="100%" aria-hidden="true"')}${ART[key].svg}</svg>`;

/** For <img> in share images. */
export const artDataUri = (key: QuotientKey) =>
  `data:image/svg+xml;base64,${Buffer.from(`${openTag('width="480" height="360"')}${ART[key].svg}</svg>`).toString("base64")}`;
