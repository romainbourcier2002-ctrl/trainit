import { Card, PageTitle } from "@/components/dashboard/shell";

// TODO(parcours coach): profile form (headline, bio, sports, area, services, slots).
export default function CoachProfileEditPage() {
  return (
    <>
      <PageTitle lead="Présentez-vous, vos sports et vos séances.">Mon profil</PageTitle>
      <Card>
        <p className="text-sm text-muted">L&apos;édition du profil arrive à la prochaine étape.</p>
      </Card>
    </>
  );
}
