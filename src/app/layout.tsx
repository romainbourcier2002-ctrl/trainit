import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "TrainIT · Ton coach sportif diplômé à Bordeaux",
    template: "%s · TrainIT",
  },
  description:
    "Trouve un coach sportif aux diplômes vérifiés à Bordeaux, réserve ta séance en ligne et paie en toute sécurité. Gratuit pour les sportifs.",
  openGraph: { type: "website", locale: "fr_FR", siteName: "TrainIT" },
};

export const viewport: Viewport = {
  themeColor: "#0c0e12",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geist.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
