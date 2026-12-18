import { DashboardShell } from "@/components/dashboard/shell";

const NAV = [
  { href: "/espace-coach", label: "Tableau de bord" },
  { href: "/espace-coach/seances", label: "Mes séances" },
  { href: "/espace-coach/profil", label: "Mon profil" },
  { href: "/espace-coach/diplomes", label: "Mes diplômes" },
  { href: "/espace-coach/paiements", label: "Paiements" },
  { href: "/espace-coach/abonnement", label: "Abonnement" },
];

export default function CoachLayout({ children }: LayoutProps<"/espace-coach">) {
  return (
    <DashboardShell title="Espace coach" nav={NAV}>
      {children}
    </DashboardShell>
  );
}
