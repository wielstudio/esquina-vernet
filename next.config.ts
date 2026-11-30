import type { NextConfig } from 'next';

// Set NEXT_PUBLIC_BASE_PATH=/esquina-vernet when building for GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
