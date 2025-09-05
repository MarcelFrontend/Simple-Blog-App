import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "fra.cloud.appwrite.io",
        pathname: `/v1/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_BUCKET}/files/**`,
      },
    ],
  },
};

export default nextConfig;
