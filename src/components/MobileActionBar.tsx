import Link from "next/link";
import { CallButton } from "./CallButton";

/**
 * Barre fixe en bas de l'écran sur mobile. La majorité des visiteurs d'un plombier
 * arrivent sur téléphone, souvent pressés : appeler ou demander un devis doit rester à un pouce.
 */
export function MobileActionBar() {
  const cell = "flex items-center justify-center gap-2 py-4 font-mono text-[14px] font-medium uppercase tracking-[0.08em]";
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t-[3px] border-ink pb-[env(safe-area-inset-bottom)] md:hidden">
      <CallButton className={`${cell} bg-ink text-jaune`} label="Appeler" />
      <Link href="/devis/" className={`${cell} bg-jaune text-ink`}>
        Devis gratuit
      </Link>
    </div>
  );
}
