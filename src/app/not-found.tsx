import Link from "next/link";
import { btn } from "@/components/buttons";

export default function NotFound() {
  return (
    <section className="container-x py-24 text-center">
      <p className="kicker">Erreur 404</p>
      <h1 className="h-display mt-3 text-5xl">Cette page a pris la fuite</h1>
      <p className="mt-4 text-lg text-mute">Elle n&apos;existe pas ou plus.</p>
      <Link href="/" className={`${btn.primary} mt-8`}>
        Retour à l&apos;accueil
      </Link>
    </section>
  );
}
