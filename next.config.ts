import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    // Use localhost for YouTube on page visits. Serve assets directly on either preview host.
    return [{
      source: '/:path((?!_next/|.*[.]).*)',
      has: [{ type: 'header', key: 'host', value: '127[.]0[.]0[.]1:3001' }],
      destination: 'http://localhost:3001/:path*',
      permanent: false,
    }];
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }];
  },
};
export default config;
