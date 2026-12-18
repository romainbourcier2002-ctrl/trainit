import { DashboardShell } from "@/components/dashboard/shell";

const NAV = [
  { href: "/espace-sportif", label: "Mes réservations" },
  { href: "/coachs", label: "Trouver un coach" },
];

export default function AthleteLayout({ children }: LayoutProps<"/espace-sportif">) {
  return (
    <DashboardShell title="Espace sportif" nav={NAV}>
      {children}
    </DashboardShell>
  );
}
