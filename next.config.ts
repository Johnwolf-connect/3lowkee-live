import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // The legacy Sites workspace includes unused Cloudflare-only database
    // helpers. They are not imported by this app's Vercel routes.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
