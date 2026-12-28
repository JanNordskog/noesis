import { SITE_URL } from "./site";

/** Every language edition. The same file is used in all of them. */
export const LANGUAGES = [
  { code: "nb", label: "Norsk", url: "https://noesistest.no" },
  { code: "sv", label: "Svenska", url: "https://noesistest.no/sv" },
  { code: "da", label: "Dansk", url: "https://noesistest.no/da" },
  { code: "en", label: "English", url: "https://en.noesistest.no" },
] as const;

type Code = (typeof LANGUAGES)[number]["code"];

/** Pages whose address differs between languages. All others share one path. */
const TRANSLATED: Record<Code, string>[] = [
  { nb: "/hurtigtest", sv: "/snabbtest", da: "/hurtigtest", en: "/quick-test" },
  { nb: "/iq-skala", sv: "/iq-skala", da: "/iq-skala", en: "/iq-scale" },
  { nb: "/sju-intelligenser", sv: "/sju-intelligenser", da: "/syv-intelligenser", en: "/seven-intelligences" },
  { nb: "/om", sv: "/om", da: "/om", en: "/about" },
];

/** Canonical address and hreflang links for a page, given its path in this edition. */
export function alternates(path: string) {
  const slugs = TRANSLATED.find((t) => Object.values(t).includes(path));
  const at = (base: string, p: string) => base + (p === "/" ? "" : p);
  const languages: Record<string, string> = {};
  for (const l of LANGUAGES) languages[l.code] = at(l.url, slugs ? slugs[l.code] : path);
  languages["x-default"] = languages.en;
  return { canonical: at(SITE_URL, path), languages };
}
