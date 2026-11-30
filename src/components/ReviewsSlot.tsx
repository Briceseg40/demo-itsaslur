import { site } from "@/config/site";

/**
 * Emplacement des avis clients.
 * L'entreprise étant fictive, aucun avis n'est affiché : en inventer serait trompeur
 * (et interdit pour un vrai professionnel). Sur un site livré, ce bloc reprend
 * les vrais avis Google de l'artisan, avec un lien vers sa fiche.
 */
export function ReviewsSlot() {
  return (
    <div className="grid border-[3px] border-dashed border-ink md:grid-cols-[auto_1fr]">
      <div className="grid place-items-center border-b-[3px] border-dashed border-ink px-8 py-6 font-display text-5xl font-[900] stretch md:border-b-0 md:border-r-[3px]" aria-hidden="true">
        ★ —
      </div>
      <div className="p-6 sm:p-8">
        <p className="font-mono text-[13px] font-medium uppercase tracking-[0.12em]">Emplacement réservé · Avis Google</p>
        <p className="mt-2 leading-relaxed">
          La note et les derniers avis de notre fiche Google s&apos;affichent ici.
          {site.demo && " Entreprise fictive, aucun avis n'est affiché."}
        </p>
      </div>
    </div>
  );
}
