import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    appDir: true, // debe estar activado si usas App Router
  },
};

export default nextConfig;
