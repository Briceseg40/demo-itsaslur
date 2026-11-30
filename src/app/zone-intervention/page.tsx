import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/content/cities";
import { PageHero } from "@/components/PageHero";
import { CoastMap } from "@/components/CoastMap";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Zone d'intervention, plombier sur la côte basque",
  description: "Plombier à Anglet, Bayonne, Biarritz, Boucau, Bidart et Arcangues. Délais d'intervention et quartiers desservis.",
  alternates: { canonical: "/zone-intervention/" },
};

export default function ZonePage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Zone d'intervention", href: "/zone-intervention/" }]} kicker="Zone d'intervention" title="Un petit secteur, pour arriver vite">
        Six communes autour de l&apos;atelier d&apos;Anglet. Ailleurs sur la côte, demandez quand même.
      </PageHero>
      <section className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="card p-3 sm:p-4">
          <CoastMap />
        </div>
        <ul className="grid gap-3">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={`/zone-intervention/${c.slug}/`} className="card group flex items-center justify-between gap-4 p-5 transition hover:border-line-strong">
                <div>
                  <p className="text-lg font-semibold">
                    Plombier à {c.name} <span className="font-normal text-mute">{c.postalCode}</span>
                  </p>
                  <p className="mt-1 text-[15px] text-mute">Délai indicatif {c.travel}</p>
                </div>
                <Icon name="arrow" className="size-5 transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
