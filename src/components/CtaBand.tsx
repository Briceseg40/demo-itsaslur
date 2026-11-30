import Link from "next/link";
import { CallButton } from "./CallButton";
import { btn } from "./buttons";

export function CtaBand({ title = "Un souci de plomberie ?", text = "Décrivez-le en deux minutes, on vous rappelle avec un premier avis et un créneau." }: { title?: string; text?: string }) {
  return (
    <section className="mt-16 border-y-[3px] border-ink bg-ink text-white">
      <div className="hazard h-4" aria-hidden="true" />
      <div className="container-x flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="h-display text-4xl text-jaune sm:text-6xl">{title}</h2>
          <p className="mt-4 text-lg text-white/80">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/devis/" className={`${btn.primary} !shadow-[4px_4px_0_#ffd400] !border-jaune`}>
            Demander un devis gratuit
          </Link>
          <CallButton className={`${btn.secondary} !shadow-[4px_4px_0_#ffd400]`} label="Appeler" />
        </div>
      </div>
    </section>
  );
}
