import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

// TODO(seo): add verified coach profiles once they exist.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return ["", "/coachs", "/devenir-coach", "/tarifs"].map((path) => ({
    url: `${base}${path}`,
  }));
}
