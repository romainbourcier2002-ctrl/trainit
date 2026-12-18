import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { PLANS } from "@/lib/pricing";

export function PricingTable() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PLANS.map((plan) => (
        <div
          key={plan.id}
          className={cn(
            "relative flex flex-col rounded-3xl border p-7",
            plan.highlighted ? "border-brand-600 shadow-xl shadow-brand-900/10" : "border-line",
          )}
        >
          {plan.highlighted ? (
            <span className="absolute -top-3 left-7 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
              Le plus choisi
            </span>
          ) : null}
          <h2 className="text-lg font-semibold">{plan.name}</h2>
          <p className="mt-1 text-sm text-muted">{plan.tagline}</p>
          <p className="mt-6">
            <span className="text-4xl font-bold">{plan.priceEuros} €</span>
            <span className="text-sm text-muted"> / mois</span>
          </p>
          <ul className="mt-6 flex-1 space-y-3 text-sm">
            {plan.features.map((feature) => (
              <li key={feature} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                {feature}
              </li>
            ))}
          </ul>
          <ButtonLink
            href={`/inscription?role=coach&offre=${plan.id}`}
            variant={plan.highlighted ? "primary" : "secondary"}
            className="mt-8"
          >
            Choisir {plan.name}
          </ButtonLink>
        </div>
      ))}
    </div>
  );
}
