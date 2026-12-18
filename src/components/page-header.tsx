import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/container";

/** Quiet page header on linen, used on secondary pages. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-linen">
      <Container className="py-14 sm:py-20">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="mt-3 max-w-3xl text-[40px] leading-[1.08] font-semibold sm:text-[52px]">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">{lead}</p> : null}
        {children}
      </Container>
    </section>
  );
}
