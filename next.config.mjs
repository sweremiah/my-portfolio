import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
// Share the session prefix with Next's worker processes through their environment.
const developmentAssetPrefix = process.env.PORTFOLIO_DEV_ASSET_PREFIX
  ?? `/__portfolio_dev_${randomUUID()}`;
process.env.PORTFOLIO_DEV_ASSET_PREFIX = developmentAssetPrefix;

export default function nextConfig(phase) {
  const isDevelopment = phase === PHASE_DEVELOPMENT_SERVER;

  /** @type {import('next').NextConfig} */
  const config = {
    turbopack: { root: projectRoot },
    outputFileTracingRoot: projectRoot,
    // Bypass older localhost bundles cached under the default /_next URLs.
    assetPrefix: isDevelopment ? developmentAssetPrefix : undefined,
    async headers() {
      if (!isDevelopment) return [];

      // Development chunk names are reused as code changes. Never store them.
      return [
        {
          source: `${developmentAssetPrefix}/_next/static/:path*`,
          headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }],
        },
      ];
    },
  };

  return config;
}
