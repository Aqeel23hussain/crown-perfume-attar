import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@crown/commerce-domain', '@crown/design-system', '@crown/motion-system'],
  experimental: {},
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
