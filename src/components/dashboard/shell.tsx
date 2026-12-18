import { LogOut } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "@/app/(auth)/actions";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/cn";

export function DashboardShell({
  title,
  nav,
  children,
}: {
  title: string;
  nav: { href: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col gap-3 p-3 md:flex-row">
      <aside className="grain flex flex-col rounded-4xl bg-ink p-4 text-white md:sticky md:top-3 md:h-[calc(100vh-1.5rem)] md:w-64 md:shrink-0">
        <div className="flex h-12 items-center px-3">
          <Logo tone="light" />
        </div>
        <p className="mt-4 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">{title}</p>
        <nav className="mt-2 flex gap-1 overflow-x-auto md:flex-1 md:flex-col">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-3 py-2.5 text-sm font-medium whitespace-nowrap text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={signOut} className="hidden md:block">
          <button className="flex w-full items-center gap-2 rounded-2xl px-3 py-2.5 text-left text-sm font-medium text-white/50 transition hover:bg-white/10 hover:text-white">
            <LogOut className="size-4" aria-hidden /> Se déconnecter
          </button>
        </form>
      </aside>
      <main className="flex-1 rounded-4xl bg-card p-6 ring-1 ring-line md:p-10">{children}</main>
    </div>
  );
}

export function PageTitle({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="font-display text-4xl font-extrabold">{children}</h1>
      {lead ? <p className="mt-2 text-muted">{lead}</p> : null}
    </header>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-3xl bg-paper p-6", className)}>{children}</div>;
}

export function LoadingCard() {
  return <div className="h-40 animate-pulse rounded-3xl bg-paper" aria-busy />;
}
