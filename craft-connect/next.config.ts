import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: 'export', // Disabled for dynamic Supabase routes
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
