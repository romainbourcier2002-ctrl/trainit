import { Logo } from "@/components/layout/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex flex-1 flex-col items-center bg-surface px-5 py-12">
      <Logo />
      <div className="mt-10 w-full max-w-md rounded-3xl border border-line bg-white p-8 shadow-sm">
        {children}
      </div>
    </main>
  );
}
