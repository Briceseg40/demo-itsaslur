import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

// En démonstration, l'exploration reste autorisée pour que Google lise la consigne noindex
// des pages (balise meta et en-tête X-Robots-Tag) et ne les affiche jamais dans ses résultats.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site.demo ? {} : { sitemap: new URL("/sitemap.xml", site.url).toString() }),
  };
}
