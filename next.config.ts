import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hosted as static files on Cloudflare (wrangler.jsonc)
  output: "export",
};

export default nextConfig;
