import Link from "next/link";
import { site } from "@/config/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-stretch" aria-label={`${site.name}, accueil`}>
      <span className={`grid place-items-center px-2.5 font-display text-[22px] font-[900] uppercase leading-none stretch ${light ? "bg-jaune text-ink" : "bg-ink text-jaune"}`}>
        IT
      </span>
      <span className={`flex flex-col justify-center border-[3px] px-2.5 py-1 leading-none ${light ? "border-jaune" : "border-ink"}`}>
        <span className={`block font-display text-[17px] font-[900] uppercase stretch ${light ? "text-white" : "text-ink"}`}>{site.shortName}</span>
        <span className={`mt-0.5 block font-mono text-[10px] uppercase tracking-[0.2em] ${light ? "text-jaune" : "text-ink"}`}>Plomberie · 64</span>
      </span>
    </Link>
  );
}
