import type { NextConfig } from 'next';

/**
 * The site is exported as plain static files (`out/`), so it can be uploaded to any host.
 * `basePath` is the folder it is served from: set it to '' for a domain root, or '/shop' etc.
 */
const basePath = '/furniro';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    // static export has no image optimizer; photos in src/assets are pre-compressed webp
    unoptimized: true,
  },
};

export default nextConfig;
