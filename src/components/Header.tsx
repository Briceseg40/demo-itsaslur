"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { Logo } from "./Logo";
import { CallButton } from "./CallButton";

export function Header() {
  const pathname = usePathname();
  // Le menu est ouvert « pour une page » : changer de page le referme sans effet supplémentaire.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-canvas">
      {/* Bandeau d'urgence défilant, comme un panneau à message variable. */}
      <div className="overflow-hidden bg-ink py-1.5 font-mono text-[12px] uppercase tracking-[0.14em] text-jaune" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10">
              {["Dépannage 7j/7", "Anglet · Bayonne · Biarritz", "Prix annoncé avant travaux", "Devis gratuit", "Assurance décennale", "Moins de 30 min de route"].map((t) => (
                <span key={t}>■ {t}</span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="container-x flex h-[70px] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden h-full items-stretch lg:flex">
          {site.nav.map((item, i) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2 border-l-[3px] border-ink whitespace-nowrap px-4 font-mono text-[12px] font-medium uppercase tracking-[0.06em] transition-colors last:border-r-[3px] hover:bg-jaune ${active ? "bg-jaune" : ""}`}
              >
                <span className="opacity-50">0{i + 1}</span> {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex h-full items-center gap-3">
          <div className="hidden items-center gap-3 md:flex [&>button]:whitespace-nowrap xl:[&>button]:inline-flex lg:[&>button]:hidden">
            <CallButton className="font-mono text-[14px] font-medium uppercase tracking-[0.06em] underline decoration-[3px] underline-offset-4 hover:bg-jaune" label="Appeler" />
            <Link href="/devis/" className="whitespace-nowrap border-[3px] border-ink bg-jaune px-4 py-2.5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] shadow-[4px_4px_0_#0b0b0b] transition hover:shadow-none hover:translate-x-1 hover:translate-y-1">
              Devis gratuit
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="border-[3px] border-ink bg-ink px-3 py-2 font-mono text-[13px] font-medium uppercase tracking-[0.1em] text-jaune lg:hidden"
          >
            {open ? "Fermer" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-mobile" className="fixed inset-x-0 bottom-0 top-[104px] z-40 overflow-y-auto bg-jaune lg:hidden">
          <nav aria-label="Navigation mobile" className="flex flex-col">
            {[{ href: "/", label: "Accueil" }, ...site.nav].map((item, i) => (
              <Link key={item.href} href={item.href} className="flex items-baseline gap-4 border-b-[3px] border-ink px-4 py-5 font-display text-3xl font-[900] uppercase stretch">
                <span className="font-mono text-sm font-medium">0{i}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
