import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/field";
import { reviewDiploma } from "@/lib/actions/admin";
import { requireUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";

export default function VerificationsPage() {
  return (
    <>
      <PageTitle lead="Accepter un diplôme vérifie le coach : sa page peut alors être publiée.">Diplômes à vérifier</PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <PendingDiplomas />
      </Suspense>
    </>
  );
}

async function PendingDiplomas() {
  await requireUser("admin");
  const db = createAdminClient();
  const { data: diplomas } = await db
    .from("diplomas")
    .select("*")
    .eq("status", "pending")
    .order("created_at")
    .limit(100);
  if (!diplomas?.length) return <Card><p className="text-body">Aucun diplôme en attente.</p></Card>;

  const coachIds = [...new Set(diplomas.map((diploma) => diploma.coach_id))];
  const [{ data: coaches }, { data: profiles }] = await Promise.all([
    db.from("coaches").select("id, display_name, slug").in("id", coachIds),
    db.from("profiles").select("id, first_name, last_name").in("id", coachIds),
  ]);
  const links = await Promise.all(
    diplomas.map(async (diploma) =>
      diploma.document_path
        ? (await db.storage.from("diplomas").createSignedUrl(diploma.document_path, 60 * 10)).data?.signedUrl
        : undefined,
    ),
  );

  return (
    <ul className="grid gap-3">
      {diplomas.map((diploma, index) => {
        const coach = coaches?.find((item) => item.id === diploma.coach_id);
        const profile = profiles?.find((item) => item.id === diploma.coach_id);
        return (
          <li key={diploma.id}>
            <Card>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">{diploma.title}</p>
                  <p className="text-sm text-muted">
                    {[profile?.first_name, profile?.last_name].filter(Boolean).join(" ") || coach?.display_name} ·{" "}
                    {[diploma.issuer, diploma.obtained_on, diploma.card_number && `carte ${diploma.card_number}`]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                {links[index] ? (
                  <a href={links[index]} target="_blank" rel="noreferrer" className="text-sm font-semibold underline underline-offset-4">
                    Ouvrir le document
                  </a>
                ) : null}
              </div>
              <form action={reviewDiploma} className="mt-4 flex flex-wrap items-center gap-2">
                <input type="hidden" name="diploma_id" value={diploma.id} />
                <input name="note" placeholder="Motif en cas de refus" className={`${inputClass} h-10 max-w-sm`} />
                <Button type="submit" name="decision" value="verified" size="sm">
                  Accepter
                </Button>
                <Button type="submit" name="decision" value="rejected" variant="outline" size="sm">
                  Refuser
                </Button>
              </form>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
