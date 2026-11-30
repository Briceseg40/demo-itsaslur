"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { Icon } from "./Icon";

type Props = { className?: string; label?: string; showNumber?: boolean };

/**
 * Bouton « Appeler ». Sur un vrai site, c'est un simple lien tel: qui ouvre le composeur du téléphone.
 * En démonstration, il n'appelle personne et explique pourquoi.
 */
export function CallButton({ className = "", label = "Appeler", showNumber = false }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setOpen(false), 4500);
    return () => clearTimeout(t);
  }, [open]);

  const text = showNumber ? `${label} ${site.phoneDisplay}` : label;

  if (!site.demo && site.phone) {
    return (
      <a href={`tel:${site.phone}`} className={className}>
        <Icon name="phone" className="size-[18px]" />
        {text}
      </a>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <Icon name="phone" className="size-[18px]" />
        {text}
      </button>
      {open && (
        <div role="status" className="toast-in fixed inset-x-4 bottom-24 z-[70] mx-auto max-w-sm border-[3px] border-jaune bg-ink p-4 text-sm leading-relaxed text-white shadow-[6px_6px_0_#ffd400] md:bottom-8">
          <p className="font-semibold">Numéro fictif</p>
          <p className="mt-1 text-white/80">
            Sur le site d&apos;un vrai artisan, ce bouton ouvre directement l&apos;appel sur le téléphone. Ici, l&apos;entreprise n&apos;existe pas.
          </p>
        </div>
      )}
    </>
  );
}
