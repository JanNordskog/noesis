import { alternates } from "@/lib/languages";
import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { VisitCounter } from "@/components/VisitCounter";
import { site, SITE_URL } from "@/lib/site";
import { JsonLd, organizationLd, websiteLd } from "@/components/seo/JsonLd";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Gratis IQ-test på svenska med resultat och svar | ${site.name}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "gratis iq test",
    "iq test på nätet",
    "iq test gratis svenska",
    "iq test utan registrering",
    "göra iq test",
    "kulturneutralt iq test",
    "iq test med svar",
    "testa iq gratis",
  ],
  authors: [{ name: site.name }],
  alternates: alternates("/"),
  openGraph: {
    type: "website",
    locale: site.locale,
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} – IQ-testet som faktiskt är gratis`,
    description: site.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} – Gratis IQ-test`,
    description: site.description,
    creator: site.twitter,
  },
  robots: { index: true, follow: true },
  category: "education",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="sv"
      className={`${fraunces.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="grain relative min-h-full">
        <JsonLd data={websiteLd()} />
        <JsonLd data={organizationLd()} />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <VisitCounter />
        </div>
      </body>
    </html>
  );
}
