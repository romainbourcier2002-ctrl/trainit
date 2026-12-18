import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";

/**
 * Legal texts. Drafts written for TrainIT's model (escrow, session code, no
 * commission); bracketed fields must be filled in and the texts reviewed by a
 * lawyer before launch.
 */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Informations légales" title={title} lead={`Dernière mise à jour : ${updated}`} />
      <Container className="max-w-3xl py-14">
        <div className="grid gap-10 text-[16px] leading-relaxed text-body [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3 [&_ul]:mt-3 [&_ul]:grid [&_ul]:gap-1.5">
          {children}
        </div>
      </Container>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
