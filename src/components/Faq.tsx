import { faqSchema } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <>
      <JsonLd data={faqSchema(items)} />
      <div className="border-[3px] border-ink bg-surface">
        {items.map((it, i) => (
          <details key={it.q} className="group border-b-[3px] border-ink last:border-b-0 open:bg-jaune/40">
            <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 text-[17px] font-bold [&::-webkit-details-marker]:hidden sm:px-6">
              <span className="font-mono text-[13px] font-medium">Q{i + 1}</span>
              <span className="flex-1">{it.q}</span>
              <span className="grid size-8 shrink-0 place-items-center bg-ink font-mono text-lg text-jaune transition group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="px-5 pb-5 leading-relaxed sm:pl-[3.6rem]">{it.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
