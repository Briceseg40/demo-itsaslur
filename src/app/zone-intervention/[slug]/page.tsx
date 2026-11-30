import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCity } from "@/content/cities";
import { services } from "@/content/services";
import { site } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { CallButton } from "@/components/CallButton";
import { CoastMap } from "@/components/CoastMap";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { btn } from "@/components/buttons";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cities.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCity((await params).slug);
  if (!c) return {};
  return {
    title: `Plombier à ${c.name} (${c.postalCode}), dépannage et devis gratuit`,
    description: `Plombier chauffagiste à ${c.name}. Fuite d'eau, débouchage, chauffe-eau, salle de bain. Intervention en ${c.travel} depuis Anglet, devis gratuit.`,
    alternates: { canonical: `/zone-intervention/${c.slug}/` },
  };
}

export default async function CityPage({ params }: Props) {
  const c = getCity((await params).slug);
  if (!c) notFound();
  const neighbours = cities.filter((x) => x.slug !== c.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Zone d'intervention", href: "/zone-intervention/" },
          { name: c.name, href: `/zone-intervention/${c.slug}/` },
        ]}
        kicker={`${c.name} · ${c.postalCode}`}
        title={`Plombier à ${c.name}`}
      >
        {c.intro}
      </PageHero>

      <section className="container-x grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          <div className="grid gap-3 sm:grid-cols-2">
            <Fact icon="clock" k="Délai indicatif" v={c.travel} />
            <Fact icon="pin" k="Départ" v="Atelier d'Anglet" />
          </div>

          <div>
            <h2 className="h-display text-3xl">Quartiers desservis</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {c.areas.map((a) => (
                <li key={a} className="rounded-full border border-line bg-surface px-4 py-2 text-[15px] font-medium">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-card)] border-l-4 border-basque bg-basque-soft p-6">
            <p className="font-semibold">Le conseil pour {c.name}</p>
            <p className="mt-2 leading-relaxed text-ink-2">{c.local}</p>
          </div>

          <div>
            <h2 className="h-display text-3xl">Nos interventions à {c.name}</h2>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 font-semibold transition hover:border-ink">
                    <Icon name={s.icon} className="size-5 text-piment" /> {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-3 sm:p-4">
            <CoastMap highlight={c.slug} />
          </div>
          <div className="card p-6">
            <p className="text-lg font-semibold">Besoin d&apos;un plombier à {c.name} ?</p>
            <p className="mt-1 text-mute">{site.emergency}</p>
            <div className="mt-5 grid gap-2.5">
              <Link href={`/devis/?ville=${c.slug}`} className={btn.primary}>
                Devis gratuit à {c.name}
              </Link>
              <CallButton className={btn.secondary} label="Appeler" />
            </div>
          </div>
        </aside>
      </section>

      <section className="container-x pb-4">
        <p className="font-semibold">On intervient aussi à</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {neighbours.map((n) => (
            <li key={n.slug}>
              <Link href={`/zone-intervention/${n.slug}/`} className="text-mute underline-offset-2 hover:text-ink hover:underline">
                Plombier {n.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title={`Un souci de plomberie à ${c.name} ?`} />
    </>
  );
}

function Fact({ icon, k, v }: { icon: "clock" | "pin"; k: string; v: string }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className="grid size-11 place-items-center rounded-xl bg-sunken">
        <Icon name={icon} />
      </span>
      <div>
        <p className="text-[13px] text-mute">{k}</p>
        <p className="text-lg font-semibold">{v}</p>
      </div>
    </div>
  );
}
