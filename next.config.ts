import type { NextConfig } from "next";

// Static export: the site is served as plain files from GitHub Pages.
// PAGES_BASE_PATH is set by the deploy workflow: "/indart-portfolio" while the
// site lives under a subpath, empty once a custom domain is attached.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.PAGES_BASE_PATH || "",
  images: { unoptimized: true },
};

export default nextConfig;
