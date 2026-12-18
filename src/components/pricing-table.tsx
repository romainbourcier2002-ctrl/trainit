import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { PLANS } from "@/lib/pricing";

export function PricingTable() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PLANS.map((plan) => (
        <article
          key={plan.id}
          className={cn(
            "relative flex flex-col rounded-[12px] border bg-white p-8",
            plan.highlighted ? "border-ink" : "border-line",
          )}
        >
          {plan.highlighted ? (
            <span className="absolute -top-3 left-8 rounded-[6px] bg-club px-2.5 py-1 text-xs font-semibold text-white">
              Le plus choisi
            </span>
          ) : null}
          <h2 className="text-xl font-semibold">{plan.name}</h2>
          <p className="mt-1 text-[15px] text-muted">{plan.tagline}</p>
          <p className="mt-8 flex items-baseline gap-1.5">
            <span className="text-[48px] leading-none font-semibold tracking-[-0.03em]">{plan.priceEuros} €</span>
            <span className="text-[15px] text-muted">/ mois</span>
          </p>
          <ul className="mt-8 flex-1 space-y-3 border-t border-line pt-8 text-[15px]">
            {plan.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <Check className="mt-0.5 size-4 shrink-0 text-club" strokeWidth={2} aria-hidden />
                {feature}
              </li>
            ))}
          </ul>
          <ButtonLink
            href={`/inscription?role=coach&offre=${plan.id}`}
            variant={plan.highlighted ? "primary" : "outline"}
            className="mt-10"
          >
            Choisir {plan.name}
          </ButtonLink>
        </article>
      ))}
    </div>
  );
}
