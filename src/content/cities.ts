/**
 * Communes desservies. Chaque objet génère une page /zone-intervention/<slug>/,
 * un levier important du référencement local (« plombier Anglet », « plombier Bayonne »…).
 * Le texte de chaque page doit rester propre à la commune, Google pénalise les pages copiées-collées.
 */
export type City = {
  slug: string;
  name: string;
  postalCode: string;
  /** Coordonnées approximatives du centre, pour la carte schématique. */
  lat: number;
  lon: number;
  /** Délai indicatif depuis l'atelier d'Anglet, en minutes. */
  travel: string;
  intro: string;
  areas: string[];
  local: string;
};

export const cities: City[] = [
  {
    slug: "plombier-anglet",
    name: "Anglet",
    postalCode: "64600",
    lat: 43.485,
    lon: -1.515,
    travel: "10 à 20 min",
    intro:
      "L'atelier est à Anglet, c'est ici qu'on intervient le plus vite. Des maisons des Cinq Cantons aux résidences de Chiberta, on connaît bien les installations du coin.",
    areas: ["Cinq Cantons", "Chiberta", "Blancpignon", "Montbrun", "Sutar", "La Chambre d'Amour"],
    local:
      "Près des plages, l'air salin use plus vite les robinets extérieurs et les raccords des douches de jardin. On vous conseille du matériel qui tient le coup.",
  },
  {
    slug: "plombier-bayonne",
    name: "Bayonne",
    postalCode: "64100",
    lat: 43.4929,
    lon: -1.4748,
    travel: "15 à 25 min",
    intro:
      "Dans le Petit et le Grand Bayonne, beaucoup d'immeubles anciens ont encore des colonnes d'origine. On a l'habitude des cages d'escalier étroites et des appartements sans ascenseur.",
    areas: ["Grand Bayonne", "Petit Bayonne", "Saint-Esprit", "Les Hauts de Bayonne", "Marracq", "Saint-Léon"],
    local:
      "Dans le centre historique, les travaux en copropriété demandent souvent l'accord du syndic. On vous aide à préparer le devis à lui transmettre.",
  },
  {
    slug: "plombier-biarritz",
    name: "Biarritz",
    postalCode: "64200",
    lat: 43.4832,
    lon: -1.5586,
    travel: "15 à 25 min",
    intro:
      "Villas anciennes, appartements en front de mer, locations saisonnières. À Biarritz on intervient beaucoup pour des propriétaires qui ne sont pas sur place, avec photos à l'appui.",
    areas: ["Saint-Charles", "La Négresse", "Côte des Basques", "Beaurivage", "Le Phare", "Saint-Martin"],
    local:
      "Vous louez votre bien ? On peut récupérer les clés auprès de votre conciergerie et vous envoyer un compte rendu en photos le jour même.",
  },
  {
    slug: "plombier-boucau",
    name: "Boucau",
    postalCode: "64340",
    lat: 43.5238,
    lon: -1.4876,
    travel: "20 à 30 min",
    intro:
      "Rive droite de l'Adour, Boucau a beaucoup de maisons individuelles avec jardin. Arrosage, robinets extérieurs, ballons d'eau chaude en garage, on y est souvent.",
    areas: ["Centre", "Haut-Boucau", "Bas-Boucau"],
    local: "Pensez à purger les robinets extérieurs avant les premières gelées, c'est le genre de détail qui évite un tuyau éclaté.",
  },
  {
    slug: "plombier-bidart",
    name: "Bidart",
    postalCode: "64210",
    lat: 43.4378,
    lon: -1.5907,
    travel: "20 à 30 min",
    intro:
      "Entre l'océan et les collines, Bidart mêle maisons basques traditionnelles et constructions récentes. Deux façons de faire la plomberie, on maîtrise les deux.",
    areas: ["Centre", "Ilbarritz", "Erretegia", "Parlementia"],
    local: "Dans les maisons anciennes, on trouve encore des canalisations en plomb. On peut vérifier les vôtres et chiffrer leur remplacement.",
  },
  {
    slug: "plombier-arcangues",
    name: "Arcangues",
    postalCode: "64200",
    lat: 43.4306,
    lon: -1.5208,
    travel: "20 à 30 min",
    intro:
      "Grandes maisons, terrains étendus, souvent un assainissement individuel. À Arcangues, une intervention commence presque toujours par trouver où passent les tuyaux.",
    areas: ["Le bourg", "Alotz"],
    local: "Pour les maisons en assainissement individuel, on travaille avec des vidangeurs du secteur si la fosse est en cause.",
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
