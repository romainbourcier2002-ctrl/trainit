import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { setServiceActive } from "@/lib/actions/coach-profile";
import { requireUser } from "@/lib/auth";
import { sportLabel } from "@/lib/content/sports";
import { getCoachSpace } from "@/lib/data/coach-space";
import { LOCATION_LABELS } from "@/lib/data/types";
import { formatEuros } from "@/lib/pricing";
import { ServiceForm } from "../forms";

export default function ServicesPage() {
  return (
    <>
      <PageTitle lead="Les séances que les sportifs peuvent réserver, avec leur durée et leur prix.">
        Prestations
      </PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <Services />
      </Suspense>
    </>
  );
}

async function Services() {
  const user = await requireUser("coach");
  const { services } = await getCoachSpace(user.id);
  return (
    <div className="grid gap-8">
      {services.length ? (
        <ul className="divide-y divide-line rounded-[12px] border border-line bg-white">
          {services.map((service) => (
            <li key={service.id} className="flex items-center gap-6 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className={service.is_active ? "font-semibold" : "font-semibold text-muted line-through"}>
                  {service.title}
                </p>
                <p className="text-sm text-muted">
                  {sportLabel(service.sport)} · {service.duration_minutes} min · {LOCATION_LABELS[service.location_type]}
                </p>
              </div>
              <p className="font-semibold">{formatEuros(service.price_cents)}</p>
              <form action={setServiceActive}>
                <input type="hidden" name="service_id" value={service.id} />
                <input type="hidden" name="active" value={service.is_active ? "false" : "true"} />
                <Button type="submit" variant="outline" size="sm">
                  {service.is_active ? "Masquer" : "Remettre en ligne"}
                </Button>
              </form>
            </li>
          ))}
        </ul>
      ) : null}
      <Card>
        <h2 className="mb-5 text-lg font-semibold">Ajouter une prestation</h2>
        <ServiceForm />
      </Card>
    </div>
  );
}
