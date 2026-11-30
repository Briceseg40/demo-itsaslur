import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Demander un devis gratuit",
  description: "Devis plomberie gratuit à Anglet, Bayonne et Biarritz. Trois étapes, deux minutes, rappel au créneau de votre choix.",
  alternates: { canonical: "/devis/" },
};

export default function DevisPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Devis gratuit", href: "/devis/" }]} kicker="Devis gratuit" title="Décrivez votre besoin, on vous rappelle">
        Trois étapes courtes. Pas de compte à créer, pas de démarchage ensuite.
      </PageHero>
      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1.4fr_0.6fr]">
        <Suspense fallback={<div className="card h-96 animate-pulse" />}>
          <QuoteForm />
        </Suspense>
        <aside className="space-y-5 text-[15px]">
          {[
            { t: "Rappel rapide", d: "Les demandes sont traitées dans la journée, du lundi au samedi." },
            { t: "Prix annoncé", d: "Vous connaissez le prix avant toute intervention." },
            { t: "Données protégées", d: "Vos coordonnées servent uniquement à répondre à votre demande." },
          ].map((x) => (
            <div key={x.t} className="flex gap-3">
              <Icon name="check" className="mt-0.5 size-5 shrink-0 text-basque" />
              <div>
                <p className="font-semibold">{x.t}</p>
                <p className="text-mute">{x.d}</p>
              </div>
            </div>
          ))}
        </aside>
      </section>
    </>
  );
}
