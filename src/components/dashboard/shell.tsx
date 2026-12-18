import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/layout/logo";
import { signOut } from "@/app/(auth)/actions";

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
    <div className="flex flex-1 flex-col bg-surface md:flex-row">
      <aside className="border-b border-line bg-white md:w-64 md:border-r md:border-b-0">
        <div className="flex h-16 items-center px-5">
          <Logo />
        </div>
        <p className="px-5 text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
        <nav className="flex gap-1 overflow-x-auto p-3 md:flex-col">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-brand-50 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <form action={signOut} className="md:mt-4">
            <button className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-muted hover:bg-brand-50 hover:text-ink">
              Se déconnecter
            </button>
          </form>
        </nav>
      </aside>
      <main className="flex-1 p-5 md:p-10">{children}</main>
    </div>
  );
}

export function PageTitle({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="text-2xl font-bold tracking-tight">{children}</h1>
      {lead ? <p className="mt-1 text-sm text-muted">{lead}</p> : null}
    </header>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-line bg-white p-6">{children}</div>;
}

export function LoadingCard() {
  return <div className="h-40 animate-pulse rounded-2xl bg-white" aria-busy />;
}
