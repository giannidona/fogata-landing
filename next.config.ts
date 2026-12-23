import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Todo el sitio se genera al compilar: no hace falta `cacheComponents`, y sin él un idioma que no existe da 404 real.
  experimental: {
    agentFeedback: true,
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:dir(3d|img|edificios|og)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] }];
  },
};

export default nextConfig;
