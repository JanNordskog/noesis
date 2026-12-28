import { ImageResponse } from "next/og";
import { artDataUri, ART } from "@/lib/quotient-art";
import { QUOTIENT_KEYS } from "@/lib/quotient-score";
import { QUOTIENTS, TEXT } from "@/lib/quotients";
import { site } from "@/lib/site";

export const alt = `${site.name} – ${TEXT.overviewName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fbf8f1", fontFamily: "sans-serif", padding: "44px 54px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 900, color: "#171327" }}>{TEXT.overviewName}</div>
          <div style={{ display: "flex", fontSize: 30, color: "#494264" }}>{site.domain}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 26 }}>
          {QUOTIENT_KEYS.map((key) => (
            <div key={key} style={{ width: 352, height: 212, display: "flex", alignItems: "center", borderRadius: 22, border: "4px solid #171327", background: ART[key].panel, padding: "0 14px" }}>
              <div style={{ display: "flex", fontSize: 54, fontWeight: 900, color: "#171327", width: 96 }}>{QUOTIENTS[key].code}</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img width={212} height={159} src={artDataUri(key)} alt="" />
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
