import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["*.localhost", "127.0.0.1"],
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/:path*",
          has: [
            {
              type: "header",
              key: "x-nexpetcare-rewrite",
              value: "(?<nexpetcareHost>[a-z0-9.-]+)",
            },
          ],
          destination: "/tenant-site/:nexpetcareHost/:path*",
        },
      ],
    };
  },
  serverExternalPackages: ["firebase-admin", "cloudinary"],
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
