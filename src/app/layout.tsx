import type { Metadata } from "next";
import localFont from "next/font/local";

import { BrandIntro } from "@/components/brand-intro";
import { GlobalPlayer } from "@/components/player/global-player";
import { PlayerProvider } from "@/components/player/player-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppWidget } from "@/components/whatsapp-widget";
import { LangProvider } from "@/components/lang-provider";
import { siteUrl } from "@/content/site";

import "./globals.css";

/** Self-hosted to avoid flaky Google Fonts fetches failing Vercel builds. */
const titillium = localFont({
  src: [
    { path: "../fonts/titillium-web-400.ttf", weight: "400", style: "normal" },
    { path: "../fonts/titillium-web-700.ttf", weight: "700", style: "normal" },
    { path: "../fonts/titillium-web-900.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Deibis Romero | El Radar TV",
  description:
    "Portal oficial de Deibis Romero en Chile: TV y radio en vivo, perfil profesional y contacto rápido.",
  openGraph: {
    title: "Deibis Romero | El Radar TV",
    description:
      "Portal oficial de Deibis Romero en Chile: TV y radio en vivo, perfil profesional y contacto rápido.",
    url: siteUrl,
    siteName: "Deibis Romero · El Radar TV",
    locale: "es_CL",
    type: "website",
    images: [
      {
        url: "/og-deibis-romero.png",
        width: 1200,
        height: 630,
        alt: "Deibis Romero · El Radar TV",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deibis Romero | El Radar TV",
    description:
      "Portal oficial de Deibis Romero en Chile: TV y radio en vivo, perfil profesional y contacto rápido.",
    images: ["/og-deibis-romero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={titillium.variable} lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('dr-intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-skip')}catch(e){}",
          }}
        />
      </head>
      <body>
        <noscript>
          <style>{".brand-intro{display:none!important}"}</style>
        </noscript>
        <BrandIntro />
        <LangProvider>
          <PlayerProvider>
            <div className="page-frame">
              <SiteHeader />
              <main>{children}</main>
              <SiteFooter />
              <WhatsAppWidget />
              <GlobalPlayer />
            </div>
          </PlayerProvider>
        </LangProvider>
      </body>
    </html>
  );
}
