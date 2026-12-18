import { Info } from "lucide-react";
import { cn } from "@/lib/cn";

/** Shown while the site runs on example data (no database connected yet). */
export function DemoNotice({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 rounded-[8px] border border-line-strong bg-white px-4 py-2.5 text-sm text-body",
        className,
      )}
    >
      <Info className="size-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden />
      Aperçu avec des profils d&apos;exemple. Les vrais coachs remplaceront ces fiches à l&apos;ouverture.
    </p>
  );
}
