import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a minimal standalone server bundle for small Docker images.
  output: "standalone",
  // Served at noesistest.no/da
  basePath: "/da",
};

export default nextConfig;
