import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      // Pages from the previous version of the site.
      { source: "/about", destination: "/en", permanent: true },
      { source: "/contact", destination: "/en#contact", permanent: true },
      { source: "/projects/:path*", destination: "/en#projects", permanent: true },
    ];
  },
};

export default nextConfig;
