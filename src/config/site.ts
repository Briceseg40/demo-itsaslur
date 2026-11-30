/**
 * Identité de l'entreprise. Tout le site lit ces valeurs.
 *
 * PROJET DE DÉMONSTRATION
 * Itsaslur Plomberie n'existe pas. Le nom a été inventé pour ce projet.
 * Aucune coordonnée n'est réelle : le téléphone, l'adresse et le SIRET
 * restent vides tant que `demo` vaut true, et les boutons d'appel
 * affichent un message au lieu de composer un numéro.
 *
 * Pour livrer le site à un vrai client : passer `demo` à false,
 * renseigner ses coordonnées, retirer `noindex` dans layout.tsx et vercel.json.
 */
export const site = {
  demo: true,
  name: "Itsaslur Plomberie",
  shortName: "Itsaslur",
  tagline: "Plombier chauffagiste sur la côte basque",
  url: "https://demo-plombier.example",
  // Crédit discret en pied de page, présent sur tous les sites livrés à des clients.
  author: {
    name: "Brice Seguret",
    role: "développeur web",
    url: "https://mon-site-e17o.vercel.app",
  },

  // Coordonnées : vides en démonstration, à remplir avec celles du client.
  phone: "",
  phoneDisplay: "05 •• •• •• ••",
  email: "",
  address: { street: "", postalCode: "64600", city: "Anglet" },
  siret: "",

  // Horaires affichés et repris dans les données structurées.
  hours: [
    { days: "Lundi au vendredi", open: "08:00", close: "18:30", schema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
    { days: "Samedi", open: "09:00", close: "12:00", schema: ["Saturday"] },
  ],
  emergency: "Dépannage urgent 7 jours sur 7",

  nav: [
    { href: "/services/", label: "Services" },
    { href: "/depannage-urgence/", label: "Urgence" },
    { href: "/zone-intervention/", label: "Zone d'intervention" },
    { href: "/a-propos/", label: "L'entreprise" },
  ],
} as const;

