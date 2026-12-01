import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // The old Sophos solutions page was removed; send old links to the homepage.
    return [{ source: "/solutions", destination: "/", permanent: true }];
  },
};

export default nextConfig;
