import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // static export has no image server
  trailingSlash: true,
};

export default nextConfig;
