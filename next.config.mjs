/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    const retiredJournalRoutes = [
      '/blog',
      '/blog/building-zero-latency-nextjs-apps',
      '/blog/kinetic-typography-and-framer-motion',
      '/blog/scaling-indie-saas-to-first-revenue',
    ];
    return retiredJournalRoutes.map((source) => ({ source, destination: '/work', permanent: true }));
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'framerusercontent.com' },
    ],
  },
};

export default nextConfig;
