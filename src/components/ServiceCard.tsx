import Link from "next/link";
import type { Service } from "@/content/services";
import { Icon } from "./Icon";

export function ServiceCard({ s, index }: { s: Service; index?: number }) {
  return (
    <Link href={`/services/${s.slug}/`} className="group flex h-full flex-col border-[3px] border-ink bg-surface p-6 transition-colors hover:bg-jaune">
      <div className="flex items-start justify-between">
        <span className="font-mono text-[13px] font-medium">{index !== undefined ? `N°${String(index + 1).padStart(2, "0")}` : "—"}</span>
        {s.urgent && <span className="bg-signal px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white">Urgence</span>}
      </div>
      <Icon name={s.icon} className="mt-6 size-10" />
      <h3 className="mt-4 text-2xl leading-none">{s.name}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-mute">{s.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 border-t-[3px] border-ink pt-3 font-mono text-[13px] font-medium uppercase tracking-[0.08em]">
        Voir le service <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
