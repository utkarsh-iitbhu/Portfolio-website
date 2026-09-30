import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The old site listed projects at /projects.
      { source: "/projects", destination: "/#projects", permanent: true },
    ];
  },
};

export default nextConfig;
