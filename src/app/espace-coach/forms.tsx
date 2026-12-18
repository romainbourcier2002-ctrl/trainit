"use client";

import { useActionState } from "react";
import { FormStatus } from "@/components/form-status";
import { Button } from "@/components/ui/button";
import { Field, inputClass } from "@/components/ui/field";
import { addService, addSlots, saveCoachProfile, uploadDiploma } from "@/lib/actions/coach-profile";
import { AREAS, SPORTS } from "@/lib/content/sports";
import { cn } from "@/lib/cn";

const selectClass = cn(inputClass, "appearance-none");
const textareaClass =
  "w-full rounded-[8px] border border-line-strong bg-white px-4 py-3 text-[15px] text-ink focus:border-ink focus:outline-none";

function Label({ text, hint, children }: { text: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-ink">{text}</span>
      {children}
      {hint ? <span className="block text-[13px] text-muted">{hint}</span> : null}
    </label>
  );
}

export type ProfileDefaults = {
  display_name: string;
  slug: string;
  headline: string;
  bio: string;
  main_sport: string;
  sports: string[];
  neighborhood: string;
  city: string;
  years_experience: string;
  cancellation_hours: number;
  is_published: boolean;
  verified: boolean;
  hasPhoto: boolean;
};

export function ProfileForm({ defaults }: { defaults: ProfileDefaults }) {
  const [state, action, pending] = useActionState(saveCoachProfile, undefined);
  return (
    <form action={action} className="grid gap-8">
      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-semibold">Votre présentation</legend>
        <Field
          label="Nom affiché"
          name="display_name"
          defaultValue={defaults.display_name}
          hint="Prénom et initiale, par exemple « Camille R. »."
          required
          maxLength={40}
        />
        <Field
          label="Adresse de votre page"
          name="slug"
          defaultValue={defaults.slug}
          hint="trainit.fr/coachs/… (lettres, chiffres et tirets)."
          required
        />
        <div className="sm:col-span-2">
          <Field
            label="Accroche"
            name="headline"
            defaultValue={defaults.headline}
            hint="Une phrase affichée sous votre nom, 120 caractères maximum."
            required
            maxLength={120}
          />
        </div>
        <div className="sm:col-span-2">
          <Label text="À propos" hint="Votre parcours, votre façon de travailler, le public que vous accompagnez.">
            <textarea name="bio" rows={6} maxLength={2000} defaultValue={defaults.bio} className={textareaClass} />
          </Label>
        </div>
        <div className="sm:col-span-2">
          <Label text="Photo de profil" hint={defaults.hasPhoto ? "Une photo est déjà en ligne. Choisissez-en une autre pour la remplacer." : "JPG ou PNG, 4 Mo maximum. Une photo de vous, souriant, en tenue."}>
            <input type="file" name="photo" accept="image/jpeg,image/png" className="block text-sm" />
          </Label>
        </div>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-semibold">Vos sports</legend>
        <Label text="Sport principal" hint="Mis en avant sur votre fiche et dans les résultats.">
          <select name="main_sport" defaultValue={defaults.main_sport} className={selectClass} required>
            <option value="">Choisir</option>
            {SPORTS.map((sport) => (
              <option key={sport.slug} value={sport.slug}>
                {sport.label}
              </option>
            ))}
          </select>
        </Label>
        <Field
          label="Années d'expérience"
          name="years_experience"
          type="number"
          min={0}
          max={60}
          defaultValue={defaults.years_experience}
        />
        <div className="sm:col-span-2">
          <p className="text-sm font-medium">Autres sports</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SPORTS.map((sport) => (
              <label
                key={sport.slug}
                className="flex cursor-pointer items-center gap-2 rounded-[8px] border border-line-strong px-3 py-2 text-sm has-checked:border-ink has-checked:bg-linen"
              >
                <input
                  type="checkbox"
                  name="sports"
                  value={sport.slug}
                  defaultChecked={defaults.sports.includes(sport.slug)}
                  className="accent-[#141414]"
                />
                {sport.label}
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-semibold">Où et comment</legend>
        <Label text="Quartier" hint="Seul le quartier est affiché, jamais votre adresse.">
          <select name="neighborhood" defaultValue={defaults.neighborhood} className={selectClass}>
            <option value="">Choisir</option>
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </Label>
        <Field label="Ville" name="city" defaultValue={defaults.city} required />
        <Label text="Délai d'annulation gratuite" hint="Jusqu'à combien d'heures avant la séance le sportif est remboursé.">
          <select name="cancellation_hours" defaultValue={String(defaults.cancellation_hours)} className={selectClass}>
            {[12, 24, 48].map((hours) => (
              <option key={hours} value={hours}>
                {hours} heures
              </option>
            ))}
          </select>
        </Label>
      </fieldset>

      <label className="flex items-start gap-3 rounded-[12px] border border-line p-5">
        <input type="checkbox" name="is_published" defaultChecked={defaults.is_published} className="mt-1 size-4 accent-[#17804f]" />
        <span>
          <span className="block font-semibold">Rendre ma page visible</span>
          <span className="text-sm text-body">
            {defaults.verified
              ? "Votre page apparaît dans les résultats de recherche."
              : "Votre page apparaîtra dès que TrainIT aura vérifié vos diplômes."}
          </span>
        </span>
      </label>

      <FormStatus state={state} />
      <div>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Enregistrement…" : "Enregistrer mon profil"}
        </Button>
      </div>
    </form>
  );
}

export function ServiceForm() {
  const [state, action, pending] = useActionState(addService, undefined);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field label="Intitulé" name="title" placeholder="Séance découverte" required maxLength={80} />
      </div>
      <div className="sm:col-span-2">
        <Field label="Description" name="description" placeholder="Bilan de forme et premier entraînement." maxLength={500} />
      </div>
      <Label text="Sport">
        <select name="sport" className={selectClass} required defaultValue="">
          <option value="">Choisir</option>
          {SPORTS.map((sport) => (
            <option key={sport.slug} value={sport.slug}>
              {sport.label}
            </option>
          ))}
        </select>
      </Label>
      <Label text="Lieu">
        <select name="location_type" className={selectClass} required defaultValue="salle">
          <option value="salle">En salle</option>
          <option value="domicile">À domicile</option>
          <option value="exterieur">En extérieur</option>
          <option value="visio">En visio</option>
        </select>
      </Label>
      <Field label="Durée (minutes)" name="duration_minutes" type="number" min={15} max={480} step={15} defaultValue={60} required />
      <Field label="Prix (€)" name="price_euros" type="number" min={5} max={1000} step={1} required />
      <div className="sm:col-span-2">
        <FormStatus state={state} />
      </div>
      <div>
        <Button type="submit" disabled={pending}>
          {pending ? "Ajout…" : "Ajouter la prestation"}
        </Button>
      </div>
    </form>
  );
}

export function SlotsForm({ today }: { today: string }) {
  const [state, action, pending] = useActionState(addSlots, undefined);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-4">
      <Field label="Date" name="date" type="date" min={today} defaultValue={today} required />
      <Field label="Heure" name="time" type="time" step={900} defaultValue="09:00" required />
      <Label text="Durée">
        <select name="duration_minutes" className={selectClass} defaultValue="60">
          {[30, 45, 60, 90, 120].map((minutes) => (
            <option key={minutes} value={minutes}>
              {minutes} min
            </option>
          ))}
        </select>
      </Label>
      <Label text="Répéter">
        <select name="weeks" className={selectClass} defaultValue="1">
          <option value="1">Une seule fois</option>
          <option value="4">Chaque semaine, 4 semaines</option>
          <option value="8">Chaque semaine, 8 semaines</option>
          <option value="12">Chaque semaine, 12 semaines</option>
        </select>
      </Label>
      <div className="sm:col-span-4">
        <FormStatus state={state} />
      </div>
      <div className="sm:col-span-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Ajout…" : "Ouvrir ce créneau"}
        </Button>
      </div>
    </form>
  );
}

export function DiplomaForm() {
  const [state, action, pending] = useActionState(uploadDiploma, undefined);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field label="Diplôme" name="title" placeholder="BPJEPS Activités de la Forme" required />
      </div>
      <Field label="Organisme" name="issuer" placeholder="Ministère des Sports" />
      <Field label="Date d'obtention" name="obtained_on" type="date" />
      <Field label="N° de carte professionnelle" name="card_number" hint="Carte d'éducateur sportif, si vous en avez une." />
      <Label text="Document" hint="PDF, JPG ou PNG, 4 Mo maximum.">
        <input type="file" name="document" accept="application/pdf,image/jpeg,image/png" required className="block text-sm" />
      </Label>
      <div className="sm:col-span-2">
        <FormStatus state={state} />
      </div>
      <div>
        <Button type="submit" disabled={pending}>
          {pending ? "Envoi…" : "Envoyer le diplôme"}
        </Button>
      </div>
    </form>
  );
}
