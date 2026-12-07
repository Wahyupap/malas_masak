import type { NextConfig } from "next";

const appUrlHost = (() => {
  try {
    return process.env.APP_URL ? new URL(process.env.APP_URL).hostname : null;
  } catch {
    return null;
  }
})();

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  allowedDevOrigins: [
    "*.run.app",
    "**.run.app",
    "aistudio.google.com",
    "*.google.com",
    "**.googleusercontent.com",
    "127.0.0.1",
    ...(appUrlHost ? [appUrlHost] : []),
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
