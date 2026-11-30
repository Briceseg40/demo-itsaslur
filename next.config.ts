import type { NextConfig } from "next";

// Export statique : le site entier tient dans out/ et se déploie partout (Vercel, Netlify, OVH).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
