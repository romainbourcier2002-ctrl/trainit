import { DashboardShell } from "@/components/dashboard/shell";

const NAV = [
  { href: "/espace-coach", label: "Accueil" },
  { href: "/espace-coach/agenda", label: "Agenda" },
  { href: "/espace-coach/seances", label: "Séances" },
  { href: "/espace-coach/prestations", label: "Prestations" },
  { href: "/espace-coach/profil", label: "Profil" },
  { href: "/espace-coach/diplomes", label: "Diplômes" },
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
