import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/palestra", destination: "/pilates", permanent: true },
      { source: "/impressum", destination: "/note-legali", permanent: true },
      { source: "/prenotazioni", destination: "/calendario", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        port: "",
        pathname: "/uploads/media/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
