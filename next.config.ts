import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Hero slideshow photos. Remove once all images live in /public/images.
    remotePatterns: [new URL("https://images.unsplash.com/**")],
  },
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
};

export default nextConfig;
