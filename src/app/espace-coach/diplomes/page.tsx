import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth";
import { getCoachSpace } from "@/lib/data/coach-space";
import { DiplomaForm } from "../forms";

const STATUS = {
  pending: { label: "En cours de vérification", className: "bg-linen text-body" },
  verified: { label: "Vérifié", className: "bg-action-soft text-action-text" },
  rejected: { label: "Refusé", className: "bg-danger/10 text-danger" },
} as const;

export default function DiplomasPage() {
  return (
    <>
      <PageTitle lead="BPJEPS, DEJEPS, licence STAPS, CQP, carte professionnelle… Nous les vérifions sous 48 h ouvrées.">
        Diplômes
      </PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <Diplomas />
      </Suspense>
    </>
  );
}

async function Diplomas() {
  const user = await requireUser("coach");
  const { diplomas } = await getCoachSpace(user.id);
  return (
    <div className="grid gap-8">
      {diplomas.length ? (
        <ul className="divide-y divide-line rounded-[12px] border border-line bg-white">
          {diplomas.map((diploma) => (
            <li key={diploma.id} className="flex items-center gap-6 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{diploma.title}</p>
                <p className="text-sm text-muted">{[diploma.issuer, diploma.obtained_on?.slice(0, 4)].filter(Boolean).join(" · ")}</p>
                {diploma.status === "rejected" && diploma.reviewer_note ? (
                  <p className="mt-1 text-sm text-danger">{diploma.reviewer_note}</p>
                ) : null}
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS[diploma.status].className}`}>
                {STATUS[diploma.status].label}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      <Card>
        <h2 className="mb-5 text-lg font-semibold">Envoyer un diplôme</h2>
        <DiplomaForm />
      </Card>
      <p className="text-sm text-muted">
        Vos documents restent privés. Seule l&apos;équipe TrainIT les consulte. Sur votre page, les sportifs voient
        uniquement l&apos;intitulé, l&apos;organisme et l&apos;année des diplômes vérifiés.
      </p>
    </div>
  );
}
