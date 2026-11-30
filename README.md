# Itsaslur Plomberie, site de démonstration

Projet de démonstration de Brice Seguret. **Itsaslur Plomberie est une entreprise fictive** : le nom est inventé, il n'y a ni téléphone, ni adresse, ni avis clients, et le formulaire de devis n'envoie rien. Le site est en `noindex` pour ne jamais apparaître dans Google.

Le contenu est écrit comme un vrai site client, 100 % plomberie. Seules une mention discrète « Entreprise fictive » en pied de page et le crédit « Site créé par Brice Seguret, développeur web » (lien vers son site) rappellent le contexte. Ce crédit en pied de page est présent sur tous les sites livrés aux clients.

Il montre ce que je livre à un artisan de la côte basque (plombier, électricien, paysagiste, coiffeur) : un site pensé pour le téléphone, visible sur les recherches locales et qui transforme une visite en appel ou en demande de devis.

## Ce que le site démontre

- **Mobile d'abord** : barre fixe « Appeler / Devis gratuit » sous le pouce, gros boutons, menu plein écran.
- **SEO local** : une page par commune (`/zone-intervention/plombier-bayonne/`…) avec un texte propre à chacune, une page par service, titres et descriptions travaillés, sitemap.
- **Données structurées schema.org** : `Plumber` (horaires, communes desservies), `Service`, `FAQPage`, `BreadcrumbList`.
- **Urgence** : page dédiée avec les bons gestes, et le formulaire propose d'appeler quand on coche « urgent ».
- **Devis en 3 étapes** : validation Zod au fil de l'eau, pré-remplissage depuis la page service ou ville (`/devis/?service=chauffe-eau`, `/devis/?ville=plombier-biarritz`).
- **Rapide et sobre** : export statique, aucun cookie, aucun traceur, carte de la zone dessinée en SVG (pas de Google Maps).
- **Accessible** : navigation clavier, lien d'évitement, contrastes, `prefers-reduced-motion`.
- **Honnête** : aucun faux avis. Un emplacement est prévu pour les avis Google de l'artisan.

## Stack

Next.js 16 (App Router, `output: "export"`), React 19, TypeScript, Tailwind CSS 4, Zod. Polices Archivo (largeur variable) et IBM Plex Mono, auto-hébergées.

## Direction artistique : template 01, brutaliste

Signalétique de chantier : jaune de balisage #FFD400, noir #0B0B0B, béton clair #EFEDE6 et un orange signal pour les urgences. Aucun arrondi, filets de 3 px, ombres franches décalées, titres en capitales très larges, étiquettes en machine à écrire, bandeau défilant et bande hachurée. Voir `src/app/globals.css`.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # génère le site statique dans out/
npm run typecheck && npm run lint
```

## Mise en ligne sur Vercel

Importer le dépôt dans Vercel, aucune variable d'environnement n'est nécessaire. `vercel.json` ajoute les en-têtes de sécurité et `X-Robots-Tag: noindex`.

## Transformer la démo en vrai site client

1. `src/config/site.ts` : passer `demo` à `false`, renseigner nom, téléphone, e-mail, adresse, SIRET, horaires et l'URL du site.
2. Retirer l'en-tête `X-Robots-Tag` de `vercel.json`.
3. Réécrire `src/content/services.ts`, `src/content/cities.ts` et `src/content/faq.ts` avec le client.
4. Brancher le formulaire sur une route API (e-mail + SMS à l'artisan) et compléter les mentions légales.
5. Remplacer `ReviewsSlot` par les vrais avis Google.

## Où modifier quoi

| Quoi | Où |
|---|---|
| Identité, coordonnées, horaires, mode démo, crédit développeur | `src/config/site.ts` |
| Page L'entreprise | `src/app/a-propos/page.tsx` |
| Services (une page chacun) | `src/content/services.ts` |
| Communes (une page chacune) | `src/content/cities.ts` |
| Couleurs et typographies | bloc `@theme` de `src/app/globals.css` |
| Données structurées | `src/lib/schema.ts` |
| Formulaire et validation | `src/components/QuoteForm.tsx`, `src/lib/quote.ts` |

## Direction artistique « Piment et ardoise »

Blanc cassé lumineux, encre bleu ardoise #0F1B2D, rouge piment d'Espelette #D4342B réservé aux actions (là où il y a du rouge, on peut cliquer), vert basque #12694F pour les signaux positifs.
