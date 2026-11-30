import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { cities } from "@/content/cities";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    "/depannage-urgence/",
    "/zone-intervention/",
    "/devis/",
    "/a-propos/",
    ...services.map((s) => `/services/${s.slug}/`),
    ...cities.map((c) => `/zone-intervention/${c.slug}/`),
  ];
  return paths.map((p) => ({ url: new URL(p, site.url).toString(), changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
