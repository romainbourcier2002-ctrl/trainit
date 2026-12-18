import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Coach photos are served from the public "coach-photos" Supabase bucket.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
  cacheComponents: true,
  experimental: {
    // Photo and diploma uploads go through Server Actions. Vercel caps a
    // request body at 4.5 MB, so files are limited to 4 MB.
    serverActions: { bodySizeLimit: "4.4mb" },
  },
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/tarifs", destination: "/devenir-coach/tarifs", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
