/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['127.0.0.1'],
  agentRules: false,
  // Keep native Argon2 out of the Turbopack/webpack graph so the platform binding loads.
  serverExternalPackages: ['@node-rs/argon2'],
  experimental: {
    // Proxy buffers the request body for /admin routes; default 10mb truncates
    // large CSV imports and surfaces as "Unexpected end of form".
    proxyClientMaxBodySize: '64mb',
    serverActions: {
      // CSV imports may embed service/blog images as base64.
      bodySizeLimit: '64mb',
    },
  },
}

export default nextConfig
