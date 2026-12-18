import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Conditions générales d'utilisation" };

// TODO(legal): replace with the final text before launch.
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Informations légales" title={<>Conditions générales d&apos;utilisation</>} />
      <Container className="max-w-3xl py-16">
        <p className="text-muted">Cette page sera complétée avant l&apos;ouverture du site.</p>
      </Container>
    </>
  );
}
