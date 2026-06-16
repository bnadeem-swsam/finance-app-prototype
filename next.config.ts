import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Turbopack doesn't misinfer it from the
  // surrounding directories (the project path contains spaces).
  turbopack: {
    root: __dirname,
  },
  // Allow loading dev resources (HMR + client chunks) when the app is opened
  // via the LAN IP, not just localhost. Without this, Next.js 16 blocks these
  // cross-origin in dev, so client components never hydrate (nav, drawers,
  // calculators stop responding to clicks).
  allowedDevOrigins: ["192.168.0.107", "localhost", "127.0.0.1"],
};

export default nextConfig;
