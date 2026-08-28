import path from "node:path"
import { fileURLToPath } from "node:url"

import type { NextConfig } from "next"

const projectRoot = path.dirname(fileURLToPath(import.meta.url))
const canonicalHost = "the.viper.foundation"

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "192.168.31.82"],
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "viper.foundation" }],
        destination: `https://${canonicalHost}/:path*`,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.viper.foundation" }],
        destination: `https://${canonicalHost}/:path*`,
        permanent: true,
      },
    ]
  },
}

export default nextConfig
