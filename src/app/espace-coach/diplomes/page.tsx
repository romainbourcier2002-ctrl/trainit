import { Card, PageTitle } from "@/components/dashboard/shell";

// TODO(parcours coach): diploma upload to the private "diplomas" bucket + admin review.
export default function DiplomasPage() {
  return (
    <>
      <PageTitle lead="BPJEPS, licence STAPS, DEJEPS, carte professionnelle…">Mes diplômes</PageTitle>
      <Card>
        <p className="text-sm text-muted">
          L&apos;envoi des diplômes arrive à la prochaine étape. Nous les vérifions avant de publier
          votre profil.
        </p>
      </Card>
    </>
  );
}
