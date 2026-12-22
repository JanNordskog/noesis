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
    default: `Free IQ Test with Instant Results and Answers | ${site.name}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "free iq test",
    "iq test no sign up",
    "iq test instant results",
    "culture fair iq test",
    "online iq test free",
    "iq test with answers",
    "real iq test",
  ],
  authors: [{ name: site.name }],
  alternates: alternates("/"),
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} — The free IQ test that's actually free`,
    description: site.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Free IQ Test`,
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
      lang="en"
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
