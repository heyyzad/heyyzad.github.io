import type { NextConfig } from 'next';
import { env } from './src/lib/env';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: env.basePath,
  images: { unoptimized: true },
  // Inline the build settings so client components read the same values.
  env: {
    BASE_PATH: env.basePath,
    SITE_ORIGIN: env.origin,
    SITE_INDEX: env.indexable ? '1' : '0',
  },
  // Stop `next dev` and `next build` from writing helper files into the repo.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    // Two root layouts (English and Malay) need one global not-found page.
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
};

export default nextConfig;
