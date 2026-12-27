/**
 * next.config.ts
 * Next.js configuration file for build settings, environment variables, and framework options.
 */

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 85] },
  async redirects() {
    // Preserve direct links to the original artwork and handout diagrams.
    return [
      ["architecture.jpg", "kinesisiq-aporia-prediction-architecture.webp"],
      ["inference.jpg", "aporia-evidence-validation-loop.webp"],
      ["comparison.jpg", "kinesisiq-and-business-intelligence.webp"],
      ["corridor.jpg", "trade-corridor-prediction-architecture.webp"],
      ["enterprise-system.jpg", "enterprise-prediction-architecture.webp"],
      ["civic-system.jpg", "civic-prediction-architecture.webp"],
      ["civic.webp", "toronto-streetcar-crossing.webp"],
      ["enterprise.webp", "freight-container-terminal.webp"],
      ["transportation.webp", "cross-border-bridge-traffic.webp"],
      ["toronto.webp", "toronto-skyline.webp"],
      ["waterfront.webp", "toronto-waterfront.webp"],
      ["kinesisiq.webp", "kinesisiq-hero-logo.webp"],
      ["aporia.jpg", "aporia-logo.webp"],
      ["mark.png", "kinesisiq-logo.png"],
      ["wordmark.png", "kinesisiq-wordmark.png"],
    ].map(([from, to]) => ({
      source: `/images/kinesisiq/${from}`,
      destination: `/images/kinesisiq/${to}`,
      permanent: true,
    }));
  },
  experimental: {
    // Allow server actions to work with other proxies
    // Required for Apple OAuth: After redirect from appleid.apple.com,
    // the origin header will be set to appleid.apple.com, so we must whitelist it
    serverActions: {
      allowedOrigins: [
        "appleid.apple.com",
      ],
    },
  },
};

export default nextConfig;
