import { BadgeCheck, KeyRound, Wallet } from "lucide-react";
import { Logo } from "@/components/layout/logo";

const POINTS = [
  { icon: BadgeCheck, text: "Des coachs aux diplômes vérifiés" },
  { icon: KeyRound, text: "Un paiement débloqué par ton code" },
  { icon: Wallet, text: "Gratuit pour les sportifs" },
];

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="grid flex-1 gap-3 p-3 lg:grid-cols-2">
      <aside className="grain relative hidden flex-col justify-between overflow-hidden rounded-5xl bg-ink p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -bottom-40 -left-40 size-[520px] rounded-full bg-lime/15 blur-3xl" />
        <Logo tone="light" />
        <div className="relative">
          <p className="font-display text-6xl leading-[0.95] font-extrabold">
            On s&apos;entraîne
            <br />
            <span className="text-lime">quand ?</span>
          </p>
          <ul className="mt-10 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-white/80">
                <span className="grid size-9 place-items-center rounded-xl bg-white/10">
                  <Icon className="size-4 text-lime" aria-hidden />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-white/40">Fait à Bordeaux</p>
      </aside>
      <div className="flex flex-col items-center justify-center rounded-5xl bg-card px-5 py-12 ring-1 ring-line sm:px-10">
        <Logo className="lg:hidden" />
        <div className="mt-8 w-full max-w-md lg:mt-0">{children}</div>
      </div>
    </main>
  );
}
