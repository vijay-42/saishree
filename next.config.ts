import type { NextConfig } from "next";
import { IMAGE_DEVICE_SIZES, IMAGE_SIZES } from "./image-sizes.mjs";

/**
 * Static export: `next build` writes a fully static site to `out/`.
 * - No server features (server actions, redirects(), headers(), proxy).
 * - Redirects for old URLs live in public/_redirects, public/.htaccess and vercel.json.
 * - Images use a custom loader that points at pre-generated WebP files
 *   (see scripts/optimize-images.mjs, run automatically before dev/build).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: IMAGE_DEVICE_SIZES,
    imageSizes: IMAGE_SIZES,
    qualities: [75],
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
