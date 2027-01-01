import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'docs',
  basePath: '/sprig-commerce',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
