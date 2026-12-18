import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/container";

/** Dark inset hero used on secondary pages. */
export function PageHero({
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
    <section className="px-3 pt-3">
      <div className="grain relative overflow-hidden rounded-5xl bg-ink text-white">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[420px] rounded-full bg-lime/10 blur-3xl" />
        <Container className="relative py-16 sm:py-24">
          {eyebrow ? <Eyebrow className="text-lime">{eyebrow}</Eyebrow> : null}
          <h1 className="mt-4 max-w-4xl animate-rise font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95] font-extrabold">
            {title}
          </h1>
          {lead ? <p className="mt-6 max-w-2xl text-lg text-white/70">{lead}</p> : null}
          {children}
        </Container>
      </div>
    </section>
  );
}
