import { DashboardShell } from "@/components/dashboard/shell";

const NAV = [
  { href: "/admin/verifications", label: "Diplômes à vérifier" },
  { href: "/admin/seances", label: "Séances sans code" },
];

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <DashboardShell title="Administration" nav={NAV}>
      {children}
    </DashboardShell>
  );
}
