import type { NextConfig } from "next";
import { securityHeaders } from "./src/config/security";

/**
 * Two deployment modes:
 *  - Default (`npm run build`): full Next.js server build with image optimisation.
 *    Recommended for Vercel, Netlify, or any Node host.
 *  - Static (`npm run build:static`): plain HTML/CSS/JS in `out/` for any static host
 *    (cPanel, S3, Cloudflare Pages, GitHub Pages).
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export", trailingSlash: true } : {}),
  // Optional: serve build assets from a sub-path (used for the hosted preview).
  ...(process.env.ASSET_PREFIX ? { assetPrefix: process.env.ASSET_PREFIX } : {}),
  images: {
    unoptimized: isStatic,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  // Security headers (production server builds; static hosts use public/_headers).
  ...(!isStatic && process.env.NODE_ENV === "production"
    ? { headers: async () => [{ source: "/:path*", headers: securityHeaders }] }
    : {}),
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
