import { ImageResponse } from "next/og";
import { artDataUri, ART } from "@/lib/quotient-art";
import { QUOTIENT_KEYS, keyFromSlug, slugFor } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";
import { site } from "@/lib/site";

export const alt = `${site.name} – ${TEXT.overviewName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const generateStaticParams = () => QUOTIENT_KEYS.map((key) => ({ quotient: slugFor(key) }));

export default async function Image({ params }: { params: Promise<{ quotient: string }> }) {
  const key = keyFromSlug((await params).quotient) ?? "eq";
  const q = QUOTIENTS[key];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fbf8f1", fontFamily: "sans-serif" }}>
        <div style={{ width: 640, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 30px 0 70px" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: "#171327" }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 128, whiteSpace: "nowrap", fontWeight: 900, color: "#6c4df0", lineHeight: 1.05, marginTop: 26 }}>
            {`${q.code} test`}
          </div>
          <div style={{ display: "flex", fontSize: 46, fontWeight: 800, color: "#171327", lineHeight: 1.15, marginTop: 10 }}>{q.name}</div>
          <div style={{ display: "flex", fontSize: 27, color: "#494264", marginTop: 34 }}>
            {`${TEXT.badge} · ${TEXT.statementCount} · ${TEXT.duration}`}
          </div>
          <div style={{ display: "flex", fontSize: 27, color: "#494264", marginTop: 6 }}>{site.domain}</div>
        </div>
        <div style={{ width: 560, display: "flex", alignItems: "center", justifyContent: "center", background: ART[key].panel, borderLeft: "6px solid #171327" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width={500} height={375} src={artDataUri(key)} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
