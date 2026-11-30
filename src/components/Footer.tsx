import Link from "next/link";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { cities } from "@/content/cities";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink pb-16 text-white md:pb-0">
      <div className="container-x grid gap-px py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
        <div className="max-w-xs">
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-white/70">{site.tagline}. Dépannage, chauffe-eau, salle de bain et chaudière.</p>
          <ul className="mt-5 space-y-1 font-mono text-[13px] text-white/70">
            {site.hours.map((h) => (
              <li key={h.days}>
                {h.days} {h.open.replace(":", "h")}–{h.close.replace(":", "h")}
              </li>
            ))}
            <li className="mt-2 inline-block bg-jaune px-2 py-0.5 text-ink">{site.emergency}</li>
          </ul>
        </div>

        <FooterCol title="Services" links={services.map((s) => ({ href: `/services/${s.slug}/`, label: s.name }))} />
        <FooterCol title="Zone d'intervention" links={cities.map((c) => ({ href: `/zone-intervention/${c.slug}/`, label: `Plombier ${c.name}` }))} />
        <FooterCol
          title="Infos"
          links={[
            { href: "/depannage-urgence/", label: "Urgence plomberie" },
            { href: "/devis/", label: "Demander un devis" },
            { href: "/a-propos/", label: "L'entreprise" },
            { href: "/mentions-legales/", label: "Mentions légales" },
          ]}
        />
      </div>

      <p className="overflow-hidden whitespace-nowrap border-y-[3px] border-jaune font-display text-[15.5vw] text-center font-[900] uppercase leading-[0.8] text-jaune stretch" aria-hidden="true">
        {site.shortName}
      </p>

      <div className="container-x flex flex-col gap-2 py-5 font-mono text-[12px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
          {site.demo && " · Entreprise fictive, site de démonstration"}
        </p>
        <p>
          Site créé par{" "}
          <a href={site.author.url} className="text-jaune underline underline-offset-2 hover:text-white">
            {site.author.name}
          </a>
          , {site.author.role}
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="border-t-[3px] border-white/20 pt-4 md:border-t-0 md:pt-0">
      <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-jaune">{title}</p>
      <ul className="mt-4 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[15px] text-white/85 hover:bg-jaune hover:text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
