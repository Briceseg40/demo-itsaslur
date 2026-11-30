import type { Metadata } from "next";
import { services } from "@/content/services";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services de plomberie et chauffage",
  description: "Fuite d'eau, débouchage, chauffe-eau, rénovation de salle de bain, entretien de chaudière. Plombier à Anglet, Bayonne et Biarritz.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Services", href: "/services/" }]} kicker="Services" title="Plomberie et chauffage, du dépannage aux travaux">
        Cinq métiers, un seul interlocuteur. Chaque intervention commence par un prix annoncé.
      </PageHero>
      <section className="container-x grid gap-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <ServiceCard key={s.slug} s={s} index={i} />
        ))}
      </section>
      <CtaBand />
    </>
  );
}
