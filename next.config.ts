import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/webp'],
    deviceSizes: [320, 640, 768, 1024, 1280],
    imageSizes: [320, 480, 640, 800],
  },
};

export default nextConfig;
