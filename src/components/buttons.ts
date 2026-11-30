/**
 * Classes partagées des boutons, template brutaliste.
 * Blocs rectangulaires, filet noir épais et ombre décalée qui s'écrase au clic.
 */
const base =
  "inline-flex items-center justify-center gap-2 border-[3px] border-ink px-5 py-3 font-mono text-[14px] font-medium uppercase tracking-[0.06em] shadow-[4px_4px_0_#0b0b0b] transition-[transform,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0b0b0b] active:translate-x-1 active:translate-y-1 active:shadow-none";

export const btn = {
  primary: `${base} bg-jaune text-ink`,
  secondary: `${base} bg-surface text-ink`,
  light: `${base} bg-ink text-jaune`,
};
