import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/projects/government-conferences-sponsorships", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;
