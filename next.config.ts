import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // the only quality allowed, so every image uses it instead of the default 75
    qualities: [90],
  },
  async redirects() {
    return [
      { source: "/projects/government-conferences-sponsorships", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;
