import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { scoreParams } from "@/lib/iq";

export const generateStaticParams = scoreParams;
export const alt = `${site.name} IQ-test`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const markSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' width='150' height='150'><rect width='48' height='48' rx='13' fill='%23241a52'/><ellipse cx='24' cy='24' rx='15.5' ry='9' fill='none' stroke='%236c4df0' stroke-width='1.8' transform='rotate(-28 24 24)'/><path d='M16 32V16l16 16V16' fill='none' stroke='%23fbf8f1' stroke-width='2.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='16' cy='16' r='3' fill='%23ff7a59'/><circle cx='32' cy='32' r='3' fill='%2316b8a6'/><circle cx='32' cy='16' r='2.4' fill='%23ffc24b'/><circle cx='16' cy='32' r='2.4' fill='%23ffc24b'/></svg>`;

export default async function Image({ params }: { params: Promise<{ iq: string }> }) {
  const { iq } = await params;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#fbf8f1",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(108,77,240,0.18), transparent 45%), radial-gradient(circle at 12% 92%, rgba(255,122,89,0.16), transparent 40%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            width={92}
            height={92}
            src={`data:image/svg+xml;utf8,${markSvg}`}
            alt=""
          />
          <span style={{ fontSize: 46, fontWeight: 800, color: "#171327" }}>
            Noēsis
          </span>
          <span
            style={{
              marginLeft: 8,
              fontSize: 22,
              fontWeight: 700,
              color: "#241a52",
              background: "#ffc24b",
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            INGEN REGISTRERING
          </span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 130,
            fontWeight: 900,
            color: "#171327",
            lineHeight: 1.05,
            marginTop: 40,
            letterSpacing: "-0.02em",
          }}
        >
          {`Jeg fikk ${iq}`}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 900,
            color: "#6c4df0",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Klarer du å slå meg?
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#494264",
            marginTop: 36,
          }}
        >
          Gratis IQ-test · 30 oppgaver · resultat med en gang · {site.domain}
        </div>
      </div>
    ),
    size,
  );
}
