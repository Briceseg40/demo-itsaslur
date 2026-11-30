import type { Metadata } from "next";
import { site } from "@/config/site";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Mentions légales", alternates: { canonical: "/mentions-legales/" } };

export default function Mentions() {
  return (
    <>
      <PageHero crumbs={[{ name: "Mentions légales", href: "/mentions-legales/" }]} title="Mentions légales" />
      <section className="container-x max-w-3xl space-y-5 py-12 leading-relaxed text-ink-2">
        {site.demo && (
          <p>
            Itsaslur Plomberie est une entreprise fictive, créée pour un site de démonstration. Elle n&apos;a ni SIRET, ni adresse, ni numéro de téléphone. Toute ressemblance avec une entreprise existante serait fortuite.
          </p>
        )}
        <p>
          Site créé par{" "}
          <a href={site.author.url} className="font-semibold underline underline-offset-2">
            {site.author.name}
          </a>
          , {site.author.role}.
        </p>
        <p>Le site ne dépose aucun cookie et n&apos;utilise aucun outil de mesure d&apos;audience. Les informations du formulaire de devis servent uniquement à répondre à la demande.</p>
      </section>
    </>
  );
}
