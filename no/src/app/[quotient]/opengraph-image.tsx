import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { QUOTIENT_KEYS, keyFromSlug, slugFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";

export const alt = `${site.name}: ${TEXT.overviewName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const generateStaticParams = () => QUOTIENT_KEYS.map((key) => ({ quotient: slugFor(key) }));

const markSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' width='92' height='92'><rect width='48' height='48' rx='8' fill='%231746a2'/><path d='M16 32V16l16 16V16' fill='none' stroke='white' stroke-width='4' stroke-linecap='square'/></svg>`;

export default async function Image({ params }: { params: Promise<{ quotient: string }> }) {
  const q = QUOTIENTS[keyFromSlug((await params).quotient) ?? "eq"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: "70px 80px", fontFamily: "sans-serif", color: "#16181d" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width={72} height={72} src={`data:image/svg+xml;utf8,${markSvg}`} alt="" />
          <span style={{ fontSize: 42, fontWeight: 700 }}>{site.name}</span>
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{`${q.code}: ${q.name}`}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#4b505b", borderTop: "2px solid #d5d8de", paddingTop: 28 }}>
          <span>{`${TEXT.badge}, ${TEXT.statementCount}, ${TEXT.duration}`}</span>
          <span>{site.domain}</span>
        </div>
      </div>
    ),
    size,
  );
}
