import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: process.env.REG_RU_STATIC_EXPORT === "1",
  },
};

export default nextConfig;
