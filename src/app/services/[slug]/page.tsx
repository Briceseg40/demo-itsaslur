import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { cities } from "@/content/cities";
import { serviceSchema } from "@/lib/schema";
import { PageHero } from "@/components/PageHero";
import { CallButton } from "@/components/CallButton";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ServiceCard } from "@/components/ServiceCard";
import { btn } from "@/components/buttons";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.seoTitle, description: s.metaDescription, alternates: { canonical: `/services/${s.slug}/` } };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <PageHero crumbs={[{ name: "Services", href: "/services/" }, { name: s.name, href: `/services/${s.slug}/` }]} kicker={s.urgent ? "Dépannage rapide" : "Travaux"} title={s.seoTitle}>
        {s.intro}
      </PageHero>

      <section className="container-x grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="h-display text-3xl">Comment on s&apos;y prend</h2>
          <ol className="mt-6 space-y-3">
            {s.steps.map((st, i) => (
              <li key={st.title} className="card flex gap-5 p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-bold text-white">{i + 1}</span>
                <div>
                  <p className="text-lg font-semibold">{st.title}</p>
                  <p className="mt-1 leading-relaxed text-mute">{st.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="h-display mt-14 text-3xl">Questions fréquentes</h2>
          <div className="mt-6">
            <Faq items={s.faq} />
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="text-lg font-semibold">Vous reconnaissez la situation ?</p>
            <ul className="mt-4 space-y-2.5">
              {s.signs.map((sign) => (
                <li key={sign} className="flex gap-2.5 leading-snug">
                  <Icon name="check" className="mt-0.5 size-[18px] shrink-0 text-basque" /> {sign}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-2.5">
              <Link href={`/devis/?service=${s.slug}`} className={btn.primary}>
                Demander un devis
              </Link>
              <CallButton className={btn.secondary} label="Appeler" />
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] bg-sunken p-6">
            <p className="font-semibold">Disponible à</p>
            <p className="mt-2 leading-relaxed text-mute">
              {cities.map((c, i) => (
                <span key={c.slug}>
                  <Link href={`/zone-intervention/${c.slug}/`} className="text-ink underline-offset-2 hover:underline">
                    {c.name}
                  </Link>
                  {i < cities.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>
        </aside>
      </section>

      <section className="container-x pb-4">
        <h2 className="h-display text-3xl">Autres services</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <ServiceCard key={o.slug} s={o} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
