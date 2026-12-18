import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Politique de confidentialité" };

// TODO(legal): replace with the final text before launch.
export default function Page() {
  return (
    <Container className="max-w-3xl py-16">
      <h1 className="text-3xl font-bold tracking-tight">Politique de confidentialité</h1>
      <p className="mt-6 text-muted">Cette page sera complétée avant l&apos;ouverture du site.</p>
    </Container>
  );
}
