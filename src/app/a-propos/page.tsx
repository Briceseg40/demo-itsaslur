import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { cities } from "@/content/cities";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "L'entreprise, plombier installé à Anglet",
  description: "Itsaslur Plomberie, plombier chauffagiste installé à Anglet. Notre façon de travailler, notre atelier et nos engagements sur la côte basque.",
  alternates: { canonical: "/a-propos/" },
};

const ways = [
  {
    icon: "phone" as const,
    t: "On décroche",
    d: "Pas de plateforme d'appel ni de répondeur qui renvoie vers un autre numéro. Vous parlez directement à celui qui viendra chez vous.",
  },
  {
    icon: "doc" as const,
    t: "Le prix avant le travail",
    d: "Au téléphone pour un dépannage, par écrit pour des travaux. Si quelque chose change sur place, on vous le dit avant de continuer.",
  },
  {
    icon: "valve" as const,
    t: "Un camion bien rempli",
    d: "Joints, raccords, résistances, groupes de sécurité. La plupart des pannes se règlent au premier passage, sans revenir trois jours plus tard.",
  },
  {
    icon: "shield" as const,
    t: "Du travail qui dure",
    d: "On pose du matériel qu'on connaît et qu'on sait réparer. Près de l'océan, on choisit des pièces qui supportent l'air salin.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "L'entreprise", href: "/a-propos/" }]} kicker="L'entreprise" title="Un plombier du coin, installé à Anglet">
        Itsaslur, c&apos;est la mer et la terre en basque. Entre les deux, il y a nos tuyaux. On travaille sur un petit secteur de la côte, et c&apos;est voulu.
      </PageHero>

      <section className="container-x grid gap-12 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-ink-2">
          <h2 className="h-display text-3xl text-ink">Pourquoi un petit secteur</h2>
          <p>
            Couvrir tout le département, c&apos;est passer ses journées dans la voiture et facturer la route. On a préféré rester autour d&apos;Anglet. Résultat, on arrive vite et on connaît les maisons du coin, des immeubles anciens du Petit Bayonne aux villas de Biarritz.
          </p>
          <p>
            Dépannage le matin, chantier de salle de bain l&apos;après-midi, entretien de chaudières avant l&apos;hiver. Le même artisan du premier appel à la facture.
          </p>
          <p className="text-base text-mute">
            On intervient à{" "}
            {cities.map((c, i) => (
              <span key={c.slug}>
                <Link href={`/zone-intervention/${c.slug}/`} className="text-ink underline-offset-2 hover:underline">
                  {c.name}
                </Link>
                {i < cities.length - 2 ? ", " : i === cities.length - 2 ? " et " : "."}
              </span>
            ))}
          </p>
        </div>

        <div>
          <h2 className="h-display text-3xl">Notre façon de travailler</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {ways.map((w) => (
              <li key={w.t} className="card p-5">
                <span className="grid size-11 place-items-center rounded-xl bg-basque-soft text-basque">
                  <Icon name={w.icon} />
                </span>
                <p className="mt-4 font-semibold">{w.t}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-sunken/60">
        <div className="container-x grid gap-6 py-12 sm:grid-cols-3">
          {site.hours.map((h) => (
            <div key={h.days}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-mute">{h.days}</p>
              <p className="mt-1 font-display text-2xl font-[650]">
                {h.open.replace(":", "h")} à {h.close.replace(":", "h")}
              </p>
            </div>
          ))}
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-piment">Urgences</p>
            <p className="mt-1 font-display text-2xl font-[650]">7 jours sur 7</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
