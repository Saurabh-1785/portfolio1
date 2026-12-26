import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  env: {
    // Shown in the footer as "Last updated".
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString().slice(0, 10),
  },
};

export default nextConfig;
