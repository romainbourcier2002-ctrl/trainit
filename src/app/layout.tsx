import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "TrainIT · Réservez un coach sportif diplômé à Bordeaux",
    template: "%s · TrainIT",
  },
  description:
    "Trouvez un coach sportif aux diplômes vérifiés à Bordeaux, réservez votre séance en ligne et payez en toute sécurité. Gratuit pour les sportifs.",
  openGraph: { type: "website", locale: "fr_FR", siteName: "TrainIT" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${hanken.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-[16px]">{children}</body>
    </html>
  );
}
