import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a minimal standalone server bundle for small Docker images.
  output: "standalone",
  poweredByHeader: false,
};

export default nextConfig;
