import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  output: process.platform === 'win32' ? undefined : 'standalone',
  transpilePackages: ['motion'],
};

export default nextConfig;
