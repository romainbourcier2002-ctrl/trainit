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
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="flex flex-col border-b border-line bg-linen p-4 md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-r md:border-b-0">
        <div className="flex h-12 items-center px-3">
          <Logo />
        </div>
        <p className="mt-4 px-3 text-xs font-semibold tracking-[0.12em] text-muted uppercase">{title}</p>
        <nav className="mt-2 flex gap-1 overflow-x-auto md:flex-1 md:flex-col">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[8px] px-3 py-2.5 text-[15px] whitespace-nowrap text-body transition-colors hover:bg-white hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={signOut} className="hidden md:block">
          <button className="flex w-full items-center gap-2 rounded-[8px] px-3 py-2.5 text-left text-[15px] text-muted transition-colors hover:bg-white hover:text-ink">
            <LogOut className="size-4" strokeWidth={1.5} aria-hidden /> Se déconnecter
          </button>
        </form>
      </aside>
      <main className="flex-1 p-6 md:p-12">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  );
}

export function PageTitle({ children, lead }: { children: ReactNode; lead?: ReactNode }) {
  return (
    <header className="mb-8 border-b border-line pb-6">
      <h1 className="text-[32px] font-semibold">{children}</h1>
      {lead ? <p className="mt-2 text-body">{lead}</p> : null}
    </header>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-[12px] border border-line bg-white p-6", className)}>{children}</div>;
}

export function LoadingCard() {
  return <div className="h-40 animate-pulse rounded-[12px] bg-linen" aria-busy />;
}
