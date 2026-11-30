/**
 * Les prestations. Chaque objet génère une page /services/<slug>/.
 * Textes rédigés pour une entreprise fictive : à réécrire avec le vrai client.
 */
export type IconName = "drop" | "pipe" | "heater" | "bath" | "flame" | "bolt";

export type Service = {
  slug: string;
  name: string;
  icon: IconName;
  urgent?: boolean;
  /** Une phrase pour la carte. */
  summary: string;
  /** Titre SEO de la page (balise title). */
  seoTitle: string;
  metaDescription: string;
  intro: string;
  /** Les situations où l'on appelle. */
  signs: string[];
  /** Ce que fait le plombier, dans l'ordre. */
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "recherche-de-fuite",
    name: "Fuite d'eau",
    icon: "drop",
    urgent: true,
    summary: "On localise la fuite, on coupe, on répare. Sans casser tout le mur pour la trouver.",
    seoTitle: "Réparation de fuite d'eau à Anglet, Bayonne et Biarritz",
    metaDescription:
      "Fuite sous l'évier, tache au plafond, compteur qui tourne tout seul. Intervention rapide sur la côte basque, devis gratuit avant travaux.",
    intro:
      "Une tache qui grandit au plafond, un compteur qui tourne alors que tout est fermé, une flaque sous l'évier. Plus on attend, plus la facture grimpe, surtout quand le voisin du dessous est concerné.",
    signs: [
      "Tache d'humidité ou peinture qui cloque",
      "Compteur qui avance robinets fermés",
      "Bruit d'écoulement la nuit",
      "Facture d'eau anormalement haute",
    ],
    steps: [
      { title: "Mise en sécurité", text: "Coupure de l'arrivée d'eau et de l'électricité si besoin, pour stopper les dégâts tout de suite." },
      { title: "Localisation", text: "Caméra thermique, humidimètre ou test de pression. On cherche avant de casser." },
      { title: "Réparation", text: "Remplacement du raccord, du joint ou du tronçon abîmé, avec les pièces dans le camion." },
      { title: "Rapport", text: "Photos et compte rendu écrit, utiles pour la déclaration à l'assurance." },
    ],
    faq: [
      {
        q: "Mon assurance prend-elle en charge la recherche de fuite ?",
        a: "Beaucoup de contrats habitation la couvrent en cas de dégât des eaux. Le rapport remis en fin d'intervention sert de justificatif, il vaut mieux vérifier votre contrat avant.",
      },
      {
        q: "Que faire en attendant votre arrivée ?",
        a: "Fermez le robinet d'arrivée générale, souvent près du compteur. Si l'eau touche une prise ou un appareil, coupez aussi le disjoncteur.",
      },
    ],
  },
  {
    slug: "debouchage",
    name: "Débouchage",
    icon: "pipe",
    urgent: true,
    summary: "Évier, WC, douche ou canalisation extérieure. Furet, pompe ou hydrocurage selon le bouchon.",
    seoTitle: "Débouchage WC et canalisations sur la côte basque",
    metaDescription:
      "WC bouché, évier qui ne s'écoule plus, odeurs de canalisation. Débouchage au furet ou par hydrocurage à Anglet, Bayonne, Biarritz et alentours.",
    intro:
      "Un WC qui déborde ou une douche qui ne se vide plus, ça ne peut pas attendre la semaine prochaine. On vient avec le matériel adapté et on vérifie que le problème ne revient pas dans un mois.",
    signs: ["L'eau stagne dans l'évier ou la douche", "WC qui remonte", "Gargouillis dans les canalisations", "Odeurs d'égout"],
    steps: [
      { title: "Diagnostic", text: "On repère où se trouve le bouchon et ce qui le cause." },
      { title: "Débouchage", text: "Pompe, furet électrique ou hydrocurage haute pression selon la profondeur." },
      { title: "Contrôle", text: "Inspection caméra si le bouchon revient souvent, pour voir l'état du tuyau." },
    ],
    faq: [
      {
        q: "Les produits déboucheurs vendus en magasin sont-ils une bonne idée ?",
        a: "Ils dépannent parfois sur un petit bouchon de cheveux. Sur un vrai bouchon ils abîment les joints et les vieux tuyaux, et ils rendent l'intervention plus délicate.",
      },
    ],
  },
  {
    slug: "chauffe-eau",
    name: "Chauffe-eau",
    icon: "heater",
    urgent: true,
    summary: "Plus d'eau chaude ? Réparation ou remplacement du ballon électrique, thermodynamique ou au gaz.",
    seoTitle: "Remplacement et réparation de chauffe-eau, Pays basque",
    metaDescription:
      "Plus d'eau chaude, ballon qui fuit, disjoncteur qui saute. Réparation ou remplacement de chauffe-eau électrique et thermodynamique sur la côte basque.",
    intro:
      "Une douche froide un lundi matin, personne n'aime ça. Souvent c'est une résistance ou un thermostat, et ça se répare dans la journée. Quand le ballon est trop vieux, on vous dit franchement s'il vaut mieux le changer.",
    signs: ["Plus d'eau chaude du tout", "Eau tiède ou qui refroidit vite", "Disjoncteur qui saute", "Fuite au pied du ballon"],
    steps: [
      { title: "Diagnostic", text: "Test de la résistance, du thermostat et du groupe de sécurité." },
      { title: "Réparation ou devis", text: "Si la pièce est en stock, on répare sur place. Sinon, devis de remplacement chiffré avant de partir." },
      { title: "Pose", text: "Remplacement, évacuation de l'ancien ballon et réglage de la température." },
    ],
    faq: [
      {
        q: "Réparer ou remplacer mon chauffe-eau ?",
        a: "Ça dépend de son âge et de l'état de la cuve. Si elle fuit, il faut le changer. Si c'est une pièce électrique, la réparation coûte nettement moins cher.",
      },
      {
        q: "Un chauffe-eau thermodynamique vaut-il le coup ?",
        a: "Il consomme moins qu'un ballon électrique classique mais coûte plus cher à l'achat et demande un peu de place. On regarde votre logement avant de le conseiller.",
      },
    ],
  },
  {
    slug: "renovation-salle-de-bain",
    name: "Salle de bain",
    icon: "bath",
    summary: "Remplacer une baignoire par une douche à l'italienne, refaire l'arrivée d'eau, poser un meuble vasque.",
    seoTitle: "Rénovation de salle de bain à Anglet, Bayonne et Biarritz",
    metaDescription:
      "Douche à l'italienne, remplacement de baignoire, salle de bain adaptée aux seniors. Plomberie et rénovation sur la côte basque, devis détaillé gratuit.",
    intro:
      "La baignoire qui ne sert plus, la douche trop petite, les joints qui noircissent. On refait la plomberie et on coordonne carreleur et électricien pour que vous n'ayez qu'un seul interlocuteur.",
    signs: ["Baignoire à remplacer par une douche", "Salle de bain à adapter pour un parent", "Tuyauterie ancienne à refaire", "Meuble vasque ou WC suspendu à poser"],
    steps: [
      { title: "Visite", text: "On vient mesurer, on écoute ce que vous voulez et on vérifie l'état des évacuations." },
      { title: "Devis détaillé", text: "Chaque poste chiffré séparément, avec les délais." },
      { title: "Chantier", text: "Protection du logement, travaux, nettoyage chaque soir." },
      { title: "Réception", text: "On vérifie tout ensemble avant de partir." },
    ],
    faq: [
      {
        q: "Combien de temps dure une rénovation de salle de bain ?",
        a: "Ça va de quelques jours pour remplacer une baignoire par une douche à plusieurs semaines pour une rénovation complète. Le devis précise la durée.",
      },
    ],
  },
  {
    slug: "entretien-chaudiere",
    name: "Chaudière",
    icon: "flame",
    summary: "Entretien annuel, attestation, dépannage. Avant l'hiver plutôt qu'en plein mois de janvier.",
    seoTitle: "Entretien et dépannage de chaudière gaz, côte basque",
    metaDescription:
      "Entretien annuel de chaudière gaz avec attestation, dépannage et remplacement. Anglet, Bayonne, Biarritz, Boucau, Bidart et Arcangues.",
    intro:
      "L'entretien d'une chaudière gaz est obligatoire chaque année, et c'est surtout le meilleur moyen d'éviter la panne le jour où il fait froid. On remet l'attestation sur place.",
    signs: ["Entretien annuel à faire", "Chaudière qui se met en sécurité", "Radiateurs qui chauffent mal", "Bruits inhabituels"],
    steps: [
      { title: "Nettoyage", text: "Brûleur, corps de chauffe et contrôle de l'évacuation des fumées." },
      { title: "Réglages", text: "Pression, combustion et sécurités vérifiées." },
      { title: "Attestation", text: "Remise sur place, à garder pour votre assurance." },
    ],
    faq: [
      {
        q: "Peut-on souscrire un contrat d'entretien ?",
        a: "Oui, avec un rappel automatique chaque année. Vous n'avez plus à y penser.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
