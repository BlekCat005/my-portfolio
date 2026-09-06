import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480],
    qualities: [60, 70, 75],
  },
};

export default nextConfig;
