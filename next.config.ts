import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: { bodySizeLimit: "100mb" },
  },
  serverExternalPackages: ["bcryptjs"],
};

export default nextConfig;
