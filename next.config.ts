import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: {
    optimizePackageImports: ["gsap", "lenis", "swiper"],
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
