"use client";

import { useEffect, useRef } from "react";

/**
 * Links each result card to its price pin, as on Planity: pointing at a card
 * darkens its pin, and pointing at a pin outlines its card. Cards carry
 * data-coach, pins data-pin, with the coach id; the active pair gets
 * data-active.
 */
export function ResultsHighlight({ children, first }: { children: React.ReactNode; first?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const activate = (id: string | undefined) => {
      element.querySelectorAll<HTMLElement>("[data-coach],[data-pin]").forEach((node) => {
        const own = node.dataset.coach ?? node.dataset.pin;
        if (own === id) node.dataset.active = "true";
        else delete node.dataset.active;
      });
    };
    activate(first);
    const onOver = (event: Event) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-coach],[data-pin]");
      if (target) activate(target.dataset.coach ?? target.dataset.pin);
    };
    element.addEventListener("pointerover", onOver);
    element.addEventListener("focusin", onOver);
    return () => {
      element.removeEventListener("pointerover", onOver);
      element.removeEventListener("focusin", onOver);
    };
  }, [first]);

  return (
    <div ref={root} className="flex flex-wrap items-stretch">
      {children}
    </div>
  );
}
