import { KeyRound } from "lucide-react";

/** The athlete's session code. Given to the coach at the end, never before. */
export function PinCard({ pin }: { pin: string }) {
  return (
    <div className="rounded-[12px] border border-ink bg-white p-6">
      <div className="flex items-center gap-4">
        <KeyRound className="size-6 shrink-0" strokeWidth={1.5} aria-hidden />
        <div>
          <p className="text-sm font-semibold">Votre code de séance</p>
          <p className="font-mono text-[32px] leading-tight font-semibold tracking-[0.25em]">
            {pin.slice(0, 3)} {pin.slice(3)}
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-body">
        Donnez ce code à votre coach à la fin de la séance, pas avant. C&apos;est lui qui déclenche son paiement. Si
        la séance n&apos;a pas lieu, ne le donnez pas : vous serez remboursé.
      </p>
    </div>
  );
}
