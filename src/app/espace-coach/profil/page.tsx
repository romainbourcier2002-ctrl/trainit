import Link from "next/link";
import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth";
import { slugify } from "@/lib/coach/validation";
import { getCoachSpace } from "@/lib/data/coach-space";
import { ProfileForm } from "../forms";

export default function CoachProfileEditPage() {
  return (
    <>
      <PageTitle lead="Ce que les sportifs voient sur votre page.">Profil</PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <Profile />
      </Suspense>
    </>
  );
}

async function Profile() {
  const user = await requireUser("coach");
  const { coach } = await getCoachSpace(user.id);
  const first = user.profile.first_name ?? "";
  const lastInitial = user.profile.last_name ? `${user.profile.last_name[0]}.` : "";

  return (
    <Card>
      {coach?.is_published && coach.verification_status === "verified" ? (
        <p className="mb-6 text-sm text-body">
          Votre page :{" "}
          <Link href={`/coachs/${coach.slug}`} className="font-semibold underline underline-offset-4">
            /coachs/{coach.slug}
          </Link>
        </p>
      ) : null}
      <ProfileForm
        defaults={{
          display_name: coach?.display_name ?? [first, lastInitial].filter(Boolean).join(" "),
          slug: coach?.slug ?? slugify(`${first} ${user.profile.last_name ?? ""}`),
          headline: coach?.headline ?? "",
          bio: coach?.bio ?? "",
          main_sport: coach?.main_sport ?? "",
          sports: coach?.sports ?? [],
          neighborhood: coach?.neighborhood ?? "",
          city: coach?.city ?? "Bordeaux",
          years_experience: coach?.years_experience?.toString() ?? "",
          cancellation_hours: coach?.cancellation_hours ?? 24,
          is_published: coach?.is_published ?? false,
          verified: coach?.verification_status === "verified",
          hasPhoto: Boolean(coach?.photo_path),
        }}
      />
    </Card>
  );
}
