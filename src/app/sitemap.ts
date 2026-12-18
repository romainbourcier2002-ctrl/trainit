import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

// TODO(seo): add verified coach profiles once they exist.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return ["", "/coachs", "/comment-ca-marche", "/devenir-coach", "/devenir-coach/tarifs", "/mentions-legales", "/cgu", "/cgv", "/confidentialite", "/cookies"].map((path) => ({
    url: `${base}${path}`,
  }));
}
