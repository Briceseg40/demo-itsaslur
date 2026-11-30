import { Breadcrumbs } from "./Breadcrumbs";

export function PageHero({ crumbs, kicker, title, children }: { crumbs: { name: string; href: string }[]; kicker?: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="border-b-[3px] border-ink bg-jaune">
      <div className="container-x pb-12 pt-8 sm:pb-16">
        <Breadcrumbs items={crumbs} />
        {kicker && <p className="kicker mt-8">{kicker}</p>}
        <h1 className="h-display mt-4 max-w-4xl text-[2.3rem] sm:text-6xl lg:text-7xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl border-l-[6px] border-ink pl-5 text-lg leading-relaxed text-ink">{children}</div>}
      </div>
    </section>
  );
}
