import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { site } from "@/config/site";
import { businessSchema } from "@/lib/schema";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { JsonLd } from "@/components/JsonLd";

const description =
  "Plombier chauffagiste à Anglet, Bayonne et Biarritz. Fuite d'eau, débouchage, chauffe-eau, salle de bain et chaudière. Devis gratuit, dépannage 7j/7.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Plombier à Anglet, Bayonne et Biarritz · ${site.name}`, template: `%s · ${site.name}` },
  description,
  applicationName: site.name,
  authors: [{ name: site.author.name }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "fr_FR", siteName: site.name, url: "/", description },
  // Démonstration : le site ne doit pas apparaître dans Google, sinon de vrais clients
  // pourraient chercher à joindre une entreprise qui n'existe pas. Passer à true pour un vrai client.
  robots: site.demo ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#ffd400", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <JsonLd data={businessSchema()} />
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-jaune focus:px-4 focus:py-2 focus:text-ink">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
