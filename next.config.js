/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
}

// Workaround for Prisma v7 build issues
if (process.env.NODE_ENV === "production") {
  process.env.PRISMA_SKIP_ENGINE_VALIDATION = "true"
}

module.exports = nextConfig
