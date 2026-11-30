"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { cities } from "@/content/cities";
import { housings, quoteSchema, slots, stepFields, urgencies, type QuoteInput } from "@/lib/quote";
import { CallButton } from "./CallButton";
import { Icon } from "./Icon";
import { btn } from "./buttons";

type Errors = Partial<Record<keyof QuoteInput, string>>;

const empty: QuoteInput = {
  service: "",
  urgency: "",
  city: "",
  housing: "" as QuoteInput["housing"],
  description: "",
  name: "",
  phone: "",
  email: "",
  slot: "Dès que possible",
  consent: false as unknown as true,
};

const steps = ["Votre besoin", "Chez vous", "Vos coordonnées"];

/**
 * Formulaire de devis en trois étapes courtes.
 * Pensé pour le pouce : gros boutons, un seul sujet par écran, validation au fil de l'eau.
 * En démonstration, rien n'est envoyé. Sur un vrai site, la soumission part vers une route API
 * qui envoie un e-mail et un SMS à l'artisan.
 */
export function QuoteForm() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<QuoteInput>(() => ({
    ...empty,
    service: services.some((s) => s.slug === params.get("service")) ? params.get("service")! : "",
    city: cities.some((c) => c.slug === params.get("ville")) ? params.get("ville")! : "",
  }));
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const set = <K extends keyof QuoteInput>(k: K, v: QuoteInput[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (fields: (keyof QuoteInput)[]) => {
    const res = quoteSchema.safeParse(data);
    if (res.success) return true;
    const next: Errors = {};
    for (const issue of res.error.issues) {
      const k = issue.path[0] as keyof QuoteInput;
      if (fields.includes(k) && !next[k]) next[k] = issue.message;
    }
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`f-${Object.keys(next)[0]}`)?.focus();
      return false;
    }
    return true;
  };

  const next = () => {
    if (!validate(stepFields[step])) return;
    if (step < steps.length - 1) {
      setStep(step + 1);
      document.getElementById("devis-form")?.scrollIntoView({ block: "start" });
    } else {
      setDone(true);
      document.getElementById("devis-form")?.scrollIntoView({ block: "start" });
    }
  };

  if (done) {
    const s = services.find((x) => x.slug === data.service);
    const c = cities.find((x) => x.slug === data.city);
    return (
      <div id="devis-form" className="card p-6 sm:p-10" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-basque-soft text-basque">
          <Icon name="check" className="size-7" />
        </span>
        <h2 className="h-display mt-5 text-3xl">Demande bien préparée, {data.name.split(" ")[0]}.</h2>
        <p className="mt-3 max-w-prose leading-relaxed text-mute">
          On vous rappelle au créneau choisi avec un premier avis et un prix. Pensez à garder votre téléphone à portée de main.
          {site.demo && " (Site de démonstration, aucune demande n'a été transmise.)"}
        </p>
        <dl className="mt-6 grid gap-3 rounded-2xl bg-sunken p-5 text-[15px] sm:grid-cols-2">
          <Recap k="Intervention" v={s?.name ?? "Autre"} />
          <Recap k="Urgence" v={urgencies.find((u) => u.id === data.urgency)?.label ?? ""} />
          <Recap k="Commune" v={c?.name ?? "Hors liste"} />
          <Recap k="Logement" v={data.housing} />
          <Recap k="Rappel" v={data.slot} />
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={btn.secondary}>
            Retour à l&apos;accueil
          </Link>
          <Link href="/depannage-urgence/" className={btn.primary}>
            Les bons gestes en attendant
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      id="devis-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        next();
      }}
      className="card p-5 sm:p-8"
    >
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Étapes">
        {steps.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined}>
            <span className={`block h-1.5 rounded-full transition-colors ${i <= step ? "bg-piment" : "bg-sunken"}`} />
            <span className={`mt-2 block text-[12px] font-semibold sm:text-[13px] ${i === step ? "text-ink" : "text-mute"}`}>
              {i + 1}. {label}
            </span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-8">
          <fieldset>
            <legend className="label text-lg">Quel est le problème ?</legend>
            <div id="f-service" tabIndex={-1} className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[...services.map((s) => ({ id: s.slug, label: s.name, icon: s.icon })), { id: "autre", label: "Autre", icon: "valve" as const }].map((o) => (
                <Choice key={o.id} name="service" checked={data.service === o.id} onChange={() => set("service", o.id)}>
                  <Icon name={o.icon} className="size-6" />
                  <span className="font-semibold">{o.label}</span>
                </Choice>
              ))}
            </div>
            <FieldError msg={errors.service} />
          </fieldset>

          <fieldset>
            <legend className="label text-lg">C&apos;est pressé ?</legend>
            <div id="f-urgency" tabIndex={-1} className="mt-3 grid gap-2.5">
              {urgencies.map((u) => (
                <Choice key={u.id} name="urgency" row checked={data.urgency === u.id} onChange={() => set("urgency", u.id)}>
                  <span className="font-semibold">{u.label}</span>
                  <span className="text-sm text-mute">{u.hint}</span>
                </Choice>
              ))}
            </div>
            <FieldError msg={errors.urgency} />
          </fieldset>

          {data.urgency === "now" && (
            <div className="flex flex-col gap-3 rounded-2xl bg-piment-soft p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[15px] leading-snug">
                <strong>Pour une fuite active, appelez plutôt.</strong> C&apos;est plus rapide qu&apos;un formulaire.
              </p>
              <CallButton className={`${btn.primary} shrink-0 !py-2.5`} label="Appeler" />
            </div>
          )}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label htmlFor="f-city" className="label">
              Commune
            </label>
            <select id="f-city" className="field" value={data.city} onChange={(e) => set("city", e.target.value)} aria-invalid={!!errors.city}>
              <option value="">Choisir…</option>
              {cities.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.postalCode})
                </option>
              ))}
              <option value="autre">Une autre commune</option>
            </select>
            <FieldError msg={errors.city} />
            {data.city === "autre" && <p className="mt-2 text-sm text-mute">Indiquez-la dans la description, on vous dira si on peut se déplacer.</p>}
          </div>

          <fieldset>
            <legend className="label">Type de logement</legend>
            <div id="f-housing" tabIndex={-1} className="grid grid-cols-2 gap-2.5">
              {housings.map((h) => (
                <Choice key={h} name="housing" checked={data.housing === h} onChange={() => set("housing", h)}>
                  <span className="text-[15px] font-semibold">{h}</span>
                </Choice>
              ))}
            </div>
            <FieldError msg={errors.housing} />
          </fieldset>

          <div>
            <label htmlFor="f-description" className="label">
              Décrivez la situation
            </label>
            <textarea
              id="f-description"
              rows={5}
              className="field resize-y"
              placeholder="Par exemple, de l'eau coule sous le ballon dans le garage depuis ce matin, j'ai coupé l'arrivée."
              value={data.description}
              onChange={(e) => set("description", e.target.value)}
              aria-invalid={!!errors.description}
            />
            <FieldError msg={errors.description} />
            <p className="mt-2 text-sm text-mute">Sur le vrai site, vous pourriez joindre une photo depuis votre téléphone.</p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Text id="name" label="Nom" autoComplete="name" value={data.name} onChange={(v) => set("name", v)} error={errors.name} />
          <Text id="phone" label="Téléphone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={(v) => set("phone", v)} error={errors.phone} />
          <Text id="email" label="E-mail (facultatif)" type="email" autoComplete="email" value={data.email} onChange={(v) => set("email", v)} error={errors.email} />
          <div>
            <label htmlFor="f-slot" className="label">
              Quand vous rappeler ?
            </label>
            <select id="f-slot" className="field" value={data.slot} onChange={(e) => set("slot", e.target.value as QuoteInput["slot"])}>
              {slots.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="flex items-start gap-3 text-[15px] leading-snug">
              <input
                id="f-consent"
                type="checkbox"
                className="mt-0.5 size-5 shrink-0 accent-[#0b0b0b]"
                checked={data.consent === true}
                onChange={(e) => set("consent", e.target.checked as true)}
                aria-invalid={!!errors.consent}
              />
              <span>J&apos;accepte d&apos;être recontacté au sujet de ma demande. Mes coordonnées ne servent à rien d&apos;autre.</span>
            </label>
            <FieldError msg={errors.consent} />
          </div>
        </div>
      )}

      <div className="mt-10 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => setStep(step - 1)} className={btn.secondary}>
            Retour
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className={btn.primary}>
          {step < steps.length - 1 ? "Continuer" : "Envoyer ma demande"}
          <Icon name="arrow" className="size-4" />
        </button>
      </div>
      <p className="mt-4 text-right text-[13px] text-mute">Démonstration, aucune donnée n&apos;est envoyée.</p>
    </form>
  );
}

function Choice({ name, checked, onChange, children, row = false }: { name: string; checked: boolean; onChange: () => void; children: React.ReactNode; row?: boolean }) {
  return (
    <label
      className={`flex cursor-pointer gap-2 rounded-2xl border-2 p-4 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-eau ${
        row ? "flex-col items-start" : "flex-col items-start"
      } ${checked ? "border-piment bg-piment-soft" : "border-line hover:border-line-strong"}`}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  );
}

function Text({
  id,
  label,
  value,
  onChange,
  error,
  ...rest
}: { id: keyof QuoteInput; label: string; value: string; onChange: (v: string) => void; error?: string } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "id">) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="label">
        {label}
      </label>
      <input id={`f-${id}`} className="field" value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `e-${id}` : undefined} {...rest} />
      <FieldError msg={error} id={`e-${id}`} />
    </div>
  );
}

function FieldError({ msg, id }: { msg?: string; id?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-signal" role="alert">
      {msg}
    </p>
  );
}

function Recap({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[13px] text-mute">{k}</dt>
      <dd className="font-semibold">{v}</dd>
    </div>
  );
}
