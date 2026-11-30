import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { CallButton } from "@/components/CallButton";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { btn } from "@/components/buttons";

export const metadata: Metadata = {
  title: "Plombier en urgence à Anglet, Bayonne et Biarritz, 7j/7",
  description: "Fuite d'eau, WC bouché, plus d'eau chaude. Que faire en attendant le plombier et comment nous joindre en urgence sur la côte basque.",
  alternates: { canonical: "/depannage-urgence/" },
};

const cases = [
  {
    t: "Fuite d'eau",
    first: "Fermez le robinet d'arrivée générale. Il est souvent près du compteur, dans le garage, un placard technique ou sous l'évier.",
    then: "Épongez, mettez une bassine sous la fuite et prévenez le voisin du dessous si vous êtes en appartement.",
    slug: "recherche-de-fuite",
  },
  {
    t: "WC ou évier bouché",
    first: "Arrêtez de tirer la chasse ou de faire couler l'eau, ça ne fera que déborder.",
    then: "Une ventouse peut suffire. Évitez la soude et les produits chimiques, ils abîment les joints.",
    slug: "debouchage",
  },
  {
    t: "Plus d'eau chaude",
    first: "Regardez si le disjoncteur du chauffe-eau a sauté au tableau électrique.",
    then: "Si de l'eau coule au pied du ballon, coupez l'électricité et l'arrivée d'eau froide du ballon.",
    slug: "chauffe-eau",
  },
  {
    t: "Odeur de gaz",
    first: "Ce n'est pas un travail de plombier en premier. Ne touchez à aucun interrupteur, ouvrez les fenêtres et sortez.",
    then: "Appelez le numéro d'urgence de votre fournisseur ou les pompiers au 18, une fois dehors.",
    slug: "",
  },
];

const faq = [
  {
    q: "Combien coûte un dépannage en urgence ?",
    a: "Ça dépend de la panne. Le prix du déplacement et de l'intervention vous est annoncé au téléphone, avant qu'on prenne la route. Pas de surprise une fois sur place.",
  },
  {
    q: "Venez-vous la nuit ?",
    a: "Pour une fuite qui ne peut pas être coupée ou un logement inondé, oui. Une majoration de nuit s'applique, annoncée avant le déplacement.",
  },
];

export default function UrgencePage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Urgence", href: "/depannage-urgence/" }]} kicker={site.emergency} title="Urgence plomberie, quoi faire tout de suite">
        Les bons gestes en attendant le plombier. Ils limitent les dégâts et souvent la facture.
      </PageHero>

      <section className="container-x py-12">
        <div className="dark-band flex flex-col gap-5 rounded-[var(--radius-card)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-2xl font-[650]">Joindre le plombier d&apos;astreinte</p>
            <p className="mt-1 text-white/70">Un humain décroche, pas un répondeur.</p>
          </div>
          <CallButton className={`${btn.primary} !px-8 !py-4 text-base`} label="Appeler le" showNumber />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {cases.map((c) => (
            <article key={c.t} className={`card p-6 ${c.slug ? "" : "border-piment/40"}`}>
              <h2 className="text-2xl font-[650] tracking-[-0.02em]">{c.t}</h2>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-piment">D&apos;abord</p>
              <p className="mt-1 leading-relaxed">{c.first}</p>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">Ensuite</p>
              <p className="mt-1 leading-relaxed text-mute">{c.then}</p>
              {c.slug && (
                <Link href={`/services/${c.slug}/`} className="mt-5 inline-block font-semibold underline-offset-2 hover:underline">
                  En savoir plus
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="container-x max-w-3xl pb-4">
        <h2 className="h-display text-3xl">Questions fréquentes</h2>
        <div className="mt-6">
          <Faq items={faq} />
        </div>
      </section>
      <CtaBand title="Pas si urgent finalement ?" text="Décrivez la situation par écrit, on vous rappelle au créneau qui vous arrange." />
    </>
  );
}
