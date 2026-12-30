import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // kedua bahasa punya layout akar sendiri, jadi 404 tidak bisa menumpang salah satunya
  experimental: { globalNotFound: true },
};

export default nextConfig;
