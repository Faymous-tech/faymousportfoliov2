import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 85 for case-study figures (sharper text in screens), 75 everywhere else.
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // "All projects" and "More about me" link to /work and /about, which have no pages yet.
  // Send them to the matching home-page sections instead of a 404.
  async redirects() {
    return [
      { source: "/work", destination: "/#work", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
    ];
  },
};

export default nextConfig;
