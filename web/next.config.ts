import type { NextConfig } from "next";

// Azure Static Web Apps (Free) serves files only, so the site is a static export: `next build`
// writes plain HTML, CSS and JS to out/. trailingSlash makes each route a folder with its own
// index.html, which is how Static Web Apps resolves a URL to a file.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
