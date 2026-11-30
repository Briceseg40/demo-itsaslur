import { z } from "zod";
import { services } from "@/content/services";
import { cities } from "@/content/cities";

export const urgencies = [
  { id: "now", label: "Urgent, aujourd'hui", hint: "Fuite, plus d'eau chaude, WC bouché" },
  { id: "week", label: "Dans la semaine", hint: "Ça gêne mais ça peut attendre un peu" },
  { id: "project", label: "Projet de travaux", hint: "Salle de bain, remplacement, devis à comparer" },
] as const;

export const housings = ["Maison", "Appartement", "Local professionnel", "Location saisonnière"] as const;
export const slots = ["Dès que possible", "Le matin", "Entre midi et deux", "En fin de journée"] as const;

const serviceIds = [...services.map((s) => s.slug), "autre"] as unknown as [string, ...string[]];
const cityIds = [...cities.map((c) => c.slug), "autre"] as unknown as [string, ...string[]];

/** Schéma partagé : le même servirait côté serveur sur un vrai site. */
export const quoteSchema = z.object({
  service: z.enum(serviceIds, { error: "Choisissez le type d'intervention." }),
  urgency: z.enum(urgencies.map((u) => u.id) as [string, ...string[]], { error: "Indiquez le niveau d'urgence." }),
  city: z.enum(cityIds, { error: "Choisissez votre commune." }),
  housing: z.enum(housings, { error: "Précisez le type de logement." }),
  description: z.string().trim().min(15, "Quelques mots de plus nous aideront à préparer l'intervention (15 caractères minimum).").max(1500),
  name: z.string().trim().min(2, "Indiquez votre nom."),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s.-]/g, ""))
    .pipe(z.string().regex(/^(?:\+33|0)[1-9]\d{8}$/, "Numéro de téléphone français attendu, par exemple 06 12 34 56 78.")),
  email: z.union([z.literal(""), z.email("Adresse e-mail invalide.")]),
  slot: z.enum(slots),
  consent: z.literal(true, { error: "Votre accord est nécessaire pour être recontacté." }),
});

export type QuoteInput = z.input<typeof quoteSchema>;

/** Champs validés à chaque étape. */
export const stepFields: (keyof QuoteInput)[][] = [
  ["service", "urgency"],
  ["city", "housing", "description"],
  ["name", "phone", "email", "slot", "consent"],
];
