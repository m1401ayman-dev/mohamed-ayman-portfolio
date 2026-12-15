/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Every distinct `quality` value actually passed to next/image across the codebase (60, 85, 88, 90, 92),
    // plus the framework default (75) for any Image left unspecified. Silences a dev-only Next.js warning;
    // no visual change.
    qualities: [60, 75, 85, 88, 90, 92],
  },
  async redirects() {
    return [
      { source: '/tools', destination: '/', permanent: true },
      { source: '/tools/:path*', destination: '/', permanent: true },
    ]
  },
}

module.exports = nextConfig
