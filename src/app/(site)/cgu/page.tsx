import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Conditions générales d'utilisation" };

// TODO(legal): replace with the final text before launch.
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Informations légales" title={<>Conditions générales d&apos;utilisation</>} />
      <Container className="max-w-3xl py-16">
        <p className="text-body">Cette page sera complétée avant l&apos;ouverture du site.</p>
      </Container>
    </>
  );
}
