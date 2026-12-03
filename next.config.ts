import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
]

const mediaUrl = process.env.NEXT_PUBLIC_MEDIA_URL

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    // Modern formats for product photos (proposal §4.2 – image optimisation)
    formats: ["image/avif", "image/webp"],
    // Uploaded images are served from object storage (src/lib/storage).
    remotePatterns: mediaUrl ? [new URL(`${mediaUrl.replace(/\/+$/, "")}/**`)] : [],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
  // 301 redirects for old URLs go here when migrating from the previous site.
  async redirects() {
    return []
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

export default withNextIntl(nextConfig)
