import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Politique de confidentialité" };

// TODO(legal): replace with the final text before launch.
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Informations légales" title={<>Politique de confidentialité</>} />
      <Container className="max-w-3xl py-16">
        <p className="text-body">Cette page sera complétée avant l&apos;ouverture du site.</p>
      </Container>
    </>
  );
}
