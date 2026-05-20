import type { Metadata } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { GoogleAnalytics } from "@/components/ga";
import { localBusinessJsonLd, websiteJsonLd } from "@/lib/business-json-ld";
import { site } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sävedalens Byggtjänst – Snickare & byggföretag i Sävedalen och Partille",
    template: "%s · Sävedalens Byggtjänst",
  },
  description:
    "Lokalt byggföretag i Sävedalen sedan 2001. Snickeri, ombyggnad, tillbyggnad, fasad, altan, uterum och byggentreprenad i Sävedalen, Partille och Göteborg.",
  keywords: [
    "snickare Sävedalen",
    "snickare Partille",
    "byggföretag Sävedalen",
    "byggföretag Partille",
    "byggentreprenör Sävedalen",
    "tillbyggnad Partille",
    "altan Sävedalen",
    "uterum Partille",
  ],
  openGraph: {
    type: "website",
    locale: "sv_SE",
    siteName: site.name,
    title: "Sävedalens Byggtjänst – Snickare & byggföretag sedan 2001",
    description:
      "Snickeri, ombyggnad, tillbyggnad, fasad, altan och uterum i Sävedalen, Partille och Göteborg.",
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sävedalens Byggtjänst",
    description: "Snickeri och bygg i Sävedalen och Partille sedan 2001.",
  },
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
  authors: [{ name: site.legalName }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sv" className={`${fraunces.variable} ${interTight.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <JsonLd data={localBusinessJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <GoogleAnalytics gaId={site.gaId} />
      </body>
    </html>
  );
}
