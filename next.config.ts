import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    serverActions: { bodySizeLimit: "6mb" }, // image uploads (5 MB cap in lib/uploads.ts)
  },
  async redirects() {
    // Keep old Google Sites URLs working.
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/artist-portfoloi", destination: "/artist-portfolio", permanent: true },
    ];
  },
};

export default nextConfig;
