import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    // One address for all domains: everything goes to www.qzenta.com
    const otherHosts = ["qzenta.com", "qzenta.co.za", "www.qzenta.co.za"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
      destination: "https://www.qzenta.com/:path*",
      permanent: true,
    }));

    return [
      ...otherHosts,
      {
        source: "/resources",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/resources/:slug",
        destination: "/insights/:slug",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/solutions",
        permanent: true,
      },
      {
        source: "/industries",
        destination: "/solutions#industries",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
