import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The site is a single page; old routes point at their section on "/".
  async redirects() {
    return [
      { source: "/services", destination: "/#services", permanent: false },
      { source: "/templates", destination: "/#built", permanent: false },
      { source: "/about", destination: "/#forge", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
