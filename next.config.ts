import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Static export for GitHub Pages: no Node server at request time, so
  // Cache Components / PPR (which need one) are not supported here.
  output: "export",
  trailingSlash: true,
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
