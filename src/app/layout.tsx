import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Entete } from "@/components/entete";
import { Pied } from "@/components/pied";
import { BarreMobile } from "@/components/barre-mobile";
import { FournisseurPanier } from "@/components/panier";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Zentriva Music — La musique nous rassemble.", template: "%s · Zentriva Music" },
  description:
    "Zentriva Music, la boutique musicale internationale de KISI PRODUCTION : albums, singles et nouveautés.",
};

export const viewport: Viewport = {
  themeColor: "#0f1f3d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geist.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <FournisseurPanier>
          <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-bordeaux focus:px-3 focus:py-2">
            Aller au contenu
          </a>
          <Entete />
          <main id="contenu" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 md:pb-10">
            {children}
          </main>
          <Pied />
          <div className="h-16 md:hidden" aria-hidden />
          <BarreMobile />
        </FournisseurPanier>
      </body>
    </html>
  );
}
