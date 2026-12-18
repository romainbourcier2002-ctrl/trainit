import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "TrainIT · Trouvez un coach sportif diplômé à Bordeaux",
    template: "%s · TrainIT",
  },
  description:
    "TrainIT met en relation sportifs et coachs aux diplômes vérifiés à Bordeaux. Réservez votre séance en ligne et payez en toute sécurité.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "TrainIT",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
