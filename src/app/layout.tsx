import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { SITE } from "@/lib/site";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://limani-recruiting.ch"),
  title: {
    default: `${SITE.name} — Talent & Unternehmen verbinden`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Limani Recruiting verbindet qualifizierte Talente mit starken Unternehmen. Bewerber und Arbeitgeber finden bei uns die passende Verbindung.",
  openGraph: {
    title: SITE.name,
    description:
      "Die Verbindung zwischen Talent und Unternehmen — modern, persönlich, effizient.",
    locale: "de_CH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${dmSans.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          href="/logo.jpeg"
          as="image"
          type="image/jpeg"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-deep text-foreground">
        <div className="site-grain" aria-hidden />
        <div className="site-content flex min-h-full flex-1 flex-col">
          <Navigation />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </div>
      </body>
    </html>
  );
}
