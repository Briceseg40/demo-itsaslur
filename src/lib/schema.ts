import { site } from "@/config/site";
import { cities } from "@/content/cities";
import type { Service } from "@/content/services";

/**
 * Données structurées schema.org. Elles aident Google à comprendre qu'il s'agit d'un artisan local,
 * ses horaires, sa zone et ses services, et peuvent enrichir l'affichage dans les résultats.
 * En démonstration, aucun téléphone ni adresse précise n'est déclaré.
 */
const abs = (path: string) => new URL(path, site.url).toString();

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": abs("/#entreprise"),
    name: site.name,
    description: `${site.tagline}. Dépannage de fuite, débouchage, chauffe-eau, salle de bain et chaudière.`,
    url: site.url,
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      ...(site.address.street ? { streetAddress: site.address.street } : {}),
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: "Pyrénées-Atlantiques",
      addressCountry: "FR",
    },
    areaServed: cities.map((c) => ({ "@type": "City", name: c.name, postalCode: c.postalCode })),
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schema,
      opens: h.open,
      closes: h.close,
    })),
    priceRange: "Devis gratuit",
  };
}

export function serviceSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.seoTitle,
    description: s.metaDescription,
    provider: { "@id": abs("/#entreprise") },
    areaServed: cities.map((c) => c.name),
    url: abs(`/services/${s.slug}/`),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.href) })),
  };
}
