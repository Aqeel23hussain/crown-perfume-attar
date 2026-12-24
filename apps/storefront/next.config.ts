import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Public storefront is build-time rendered and served as static files.
  output: 'export',
  transpilePackages: ['@crown/commerce-domain', '@crown/design-system', '@crown/motion-system'],
  productionBrowserSourceMaps: false,
  // Static export has no Next.js image optimizer runtime.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
