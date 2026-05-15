/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: false,   // 🔥 disable Turbopack completely
  },
};

module.exports = nextConfig;