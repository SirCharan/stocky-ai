import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Multi-zone: served under stockyai.in/ with its own asset namespace so /_next stays free for /signals.
  assetPrefix: "/home-static",
  async rewrites() {
    return [{ source: "/home-static/_next/:path+", destination: "/_next/:path+" }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
