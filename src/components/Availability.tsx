/** Pastille « disponible ». En démonstration, elle n'affiche pas de faux statut en temps réel. */
export function Availability({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 border-[3px] px-3 py-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.12em] ${light ? "border-jaune text-jaune" : "border-ink bg-ink text-jaune"}`}>
      <span className="relative flex size-2.5">
        <span className="ping-soft absolute inset-0 bg-signal" />
        <span className="relative size-2.5 bg-signal" />
      </span>
      Dépannage 7j/7
    </span>
  );
}
