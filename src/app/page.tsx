import Link from "next/link";
import { services } from "@/content/services";
import { cities } from "@/content/cities";
import { generalFaq } from "@/content/faq";
import { site } from "@/config/site";
import { CallButton } from "@/components/CallButton";
import { CoastMap } from "@/components/CoastMap";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { ReviewsSlot } from "@/components/ReviewsSlot";
import { btn } from "@/components/buttons";

const reflexes = [
  { t: "Coupez l'eau", d: "Le robinet général est souvent près du compteur, dans le garage ou sous l'évier." },
  { t: "Coupez le courant", d: "Si l'eau approche d'une prise ou d'un appareil, baissez le disjoncteur." },
  { t: "Prenez des photos", d: "Elles serviront pour l'assurance et nous aident à préparer l'intervention." },
  { t: "Appelez", d: "On vous dit au téléphone ce qu'on peut faire et à quel prix." },
];

const process = [
  { t: "Vous nous contactez", d: "Par téléphone pour une urgence, par le formulaire pour le reste. Deux minutes suffisent." },
  { t: "On vous rappelle", d: "Avec un premier avis et un créneau. Pour une urgence, on part dans la foulée." },
  { t: "Prix annoncé", d: "Avant de toucher à quoi que ce soit, vous savez combien ça coûte." },
  { t: "Travail propre", d: "Bâche au sol, chantier nettoyé, facture et photos envoyées par e-mail." },
];

const promises = [
  { icon: "doc" as const, t: "Devis écrit et gratuit", d: "Chaque poste chiffré séparément, pour comparer sans mauvaise surprise." },
  { icon: "shield" as const, t: "Assurance décennale", d: "L'attestation est jointe à chaque devis de travaux." },
  { icon: "clock" as const, t: "Créneau tenu", d: "Si on a du retard, on vous prévient. Pas d'après-midi entière à attendre." },
  { icon: "check" as const, t: "Garantie sur les pièces", d: "Les pièces posées sont garanties, la main-d'œuvre aussi." },
];

export default function Home() {
  return (
    <>
      {/* HERO : une affiche de chantier, pas une carte. */}
      <section className="border-b-[3px] border-ink bg-jaune">
        <div className="container-x pb-10 pt-8 sm:pt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] uppercase tracking-[0.14em]">
            <span className="bg-ink px-2 py-1 text-jaune">Plombier · Chauffagiste</span>
            <span>Anglet 64600 · Atelier</span>
          </div>
          <h1 className="h-display mt-8 text-[clamp(3.4rem,14vw,9.5rem)] leading-[0.84]">
            Fuite ?<br />
            On arrive.
          </h1>
          <div className="mt-8 grid gap-8 border-t-[3px] border-ink pt-6 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-lg font-medium leading-relaxed sm:text-xl">
              Plombier à Anglet, Bayonne et Biarritz. Fuite, WC bouché, plus d&apos;eau chaude ou salle de bain à refaire.{" "}
              <mark className="bg-ink px-1 text-jaune">Le prix est annoncé avant de toucher à quoi que ce soit.</mark>
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/devis/" className={`${btn.light} !px-7 !py-4 text-base`}>
                Devis gratuit <Icon name="arrow" className="size-4" />
              </Link>
              <CallButton className={`${btn.secondary} !px-7 !py-4 text-base`} label="Appeler le" showNumber />
            </div>
          </div>
        </div>
        <div className="hazard h-5 border-t-[3px] border-ink" aria-hidden="true" />
      </section>

      {/* CHIFFRES CLÉS, en tableau. */}
      <section className="border-b-[3px] border-ink bg-canvas" aria-label="Engagements">
        <ul className="container-x grid grid-cols-2 lg:grid-cols-4">
          {[
            ["7/7", "Dépannage urgent"],
            ["6", "Communes desservies"],
            ["30'", "Max. de route depuis l'atelier"],
            ["0 €", "Le devis, toujours"],
          ].map(([k, v], i) => (
            <li key={v} className={`border-ink py-6 pr-4 ${i % 2 ? "border-l-[3px] pl-4" : ""} ${i > 1 ? "border-t-[3px] lg:border-t-0" : ""} ${i === 2 ? "lg:border-l-[3px] lg:pl-4" : ""}`}>
              <p className="font-display text-4xl font-[900] uppercase stretch sm:text-5xl">{k}</p>
              <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.12em]">{v}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* RÉFLEXES : en grand, numérotés comme une consigne de sécurité. */}
      <section className="border-b-[3px] border-ink bg-ink text-white" aria-labelledby="reflexes">
        <div className="container-x py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="reflexes" className="h-display text-4xl text-jaune sm:text-6xl">
              L&apos;eau coule&nbsp;?<br />4 réflexes.
            </h2>
            <p className="max-w-sm font-mono text-[13px] uppercase leading-relaxed tracking-[0.06em] text-white/70">
              {site.emergency}. Faites ça en attendant, on se met en route.
            </p>
          </div>
          <ol className="mt-12 grid border-[3px] border-jaune sm:grid-cols-2 lg:grid-cols-4">
            {reflexes.map((r, i) => (
              <li key={r.t} className="border-jaune p-6 [&:not(:first-child)]:border-t-[3px] sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l-[3px] lg:[&:not(:first-child)]:border-l-[3px] lg:[&:not(:first-child)]:border-t-0">
                <span className="font-display text-7xl font-[900] leading-none text-jaune stretch">{i + 1}</span>
                <p className="mt-4 text-xl font-bold uppercase">{r.t}</p>
                <p className="mt-2 leading-relaxed text-white/75">{r.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <CallButton className={`${btn.primary} !border-jaune !shadow-[4px_4px_0_#ffd400] !px-8 !py-4 text-base`} label="Appeler maintenant" />
            <Link href="/depannage-urgence/" className="inline-flex items-center gap-2 px-2 py-4 font-mono text-[14px] uppercase tracking-[0.06em] text-jaune underline decoration-[3px] underline-offset-4">
              Toutes les urgences <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES : un index numéroté. */}
      <section className="container-x py-16 sm:py-20" aria-labelledby="services-titre">
        <div className="flex flex-col justify-between gap-4 border-b-[3px] border-ink pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="kicker">Index des services</p>
            <h2 id="services-titre" className="h-display mt-4 text-4xl sm:text-6xl">
              Du dépannage
              <br />à la salle de bain
            </h2>
          </div>
          <Link href="/services/" className="inline-flex items-center gap-2 font-mono text-[14px] uppercase tracking-[0.06em] underline decoration-[3px] underline-offset-4 hover:bg-jaune">
            Tous les services <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <ul>
          {services.map((s, i) => (
            <li key={s.slug} className="border-b-[3px] border-ink">
              <Link href={`/services/${s.slug}/`} className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-jaune sm:grid-cols-[5rem_1fr_1.2fr_auto] sm:py-7">
                <span className="pl-1 font-mono text-[14px]">N°{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl font-[900] uppercase leading-none stretch sm:text-4xl">
                  {s.name}
                  {s.urgent && <span className="ml-3 inline-block -translate-y-1 bg-signal px-1.5 py-0.5 align-middle font-mono text-[11px] font-medium tracking-[0.1em] text-white">Urgence</span>}
                </span>
                <span className="hidden leading-relaxed text-mute sm:block">{s.summary}</span>
                <Icon name="arrow" className="size-7 transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
          <li className="border-b-[3px] border-ink">
            <Link href="/devis/?service=autre" className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-jaune sm:grid-cols-[5rem_1fr_1.2fr_auto] sm:py-7">
              <span className="pl-1 font-mono text-[14px]">N°??</span>
              <span className="font-display text-2xl font-[900] uppercase leading-none stretch sm:text-4xl">Autre chose</span>
              <span className="hidden leading-relaxed text-mute sm:block">Robinet qui goutte, adoucisseur, raccordement de lave-vaisselle. Décrivez, on vous dit.</span>
              <Icon name="arrow" className="size-7 transition group-hover:translate-x-1" />
            </Link>
          </li>
        </ul>
      </section>

      {/* ZONE */}
      <section className="border-y-[3px] border-ink bg-surface" aria-labelledby="zone-titre">
        <div className="container-x grid lg:grid-cols-2">
          <div className="py-16 lg:border-r-[3px] lg:border-ink lg:pr-10">
            <p className="kicker">Zone d&apos;intervention</p>
            <h2 id="zone-titre" className="h-display mt-4 text-4xl sm:text-6xl">
              6 communes.
              <br />
              30 min max.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed">
              L&apos;atelier est à Anglet. Rester sur un petit secteur, c&apos;est ce qui permet d&apos;arriver vite et de ne pas facturer des heures de route.
            </p>
            <ul className="mt-8 border-t-[3px] border-ink">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link href={`/zone-intervention/${c.slug}/`} className="flex items-center justify-between border-b-[3px] border-ink px-1 py-3 text-lg font-bold uppercase transition-colors hover:bg-jaune">
                    {c.name}
                    <span className="font-mono text-[13px] font-medium">{c.postalCode} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid place-items-center border-t-[3px] border-ink p-6 lg:border-t-0 lg:p-10">
            <div className="w-full border-[3px] border-ink bg-canvas p-3 shadow-[8px_8px_0_#0b0b0b]">
              <CoastMap />
            </div>
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section className="container-x py-16 sm:py-20">
        <p className="kicker">Procédure</p>
        <h2 className="h-display mt-4 max-w-3xl text-4xl sm:text-6xl">Pas de surprise sur la facture</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <li key={p.t} className="card p-6">
              <span className="inline-block bg-jaune px-2 font-mono text-[13px] font-medium">Étape {i + 1}/4</span>
              <p className="mt-4 text-xl font-bold uppercase">{p.t}</p>
              <p className="mt-2 leading-relaxed text-mute">{p.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ENGAGEMENTS + AVIS */}
      <section className="border-t-[3px] border-ink">
        <div className="container-x py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="kicker">Engagements</p>
              <h2 className="h-display mt-4 text-4xl sm:text-6xl">Noir sur blanc</h2>
            </div>
            <ul className="border-t-[3px] border-ink">
              {promises.map((p) => (
                <li key={p.t} className="grid grid-cols-[auto_1fr] gap-5 border-b-[3px] border-ink py-5">
                  <span className="grid size-12 place-items-center bg-ink text-jaune">
                    <Icon name={p.icon} />
                  </span>
                  <div>
                    <p className="text-lg font-bold uppercase">{p.t}</p>
                    <p className="mt-1 leading-relaxed text-mute">{p.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-14">
            <ReviewsSlot />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x grid gap-8 pb-4 lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="faq-titre">
        <div>
          <p className="kicker">Questions fréquentes</p>
          <h2 id="faq-titre" className="h-display mt-4 text-4xl sm:text-6xl">
            Avant d&apos;appeler
          </h2>
        </div>
        <Faq items={generalFaq} />
      </section>

      <CtaBand />
    </>
  );
}
