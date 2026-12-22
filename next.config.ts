import type { NextConfig } from "next";

const LEGACY_VERCEL_HOSTS = [
  "mr-eagle-portfolio\\.vercel\\.app",
  "mr-eagle-portfolio-casihenrys-projects\\.vercel\\.app",
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/capabilities",
        destination: "/services",
        permanent: true,
      },
      ...LEGACY_VERCEL_HOSTS.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: "https://www.mreagle.xyz/:path*",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
