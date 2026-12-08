import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 keeps text in product screenshots sharp.
    qualities: [75, 90],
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
