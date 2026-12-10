/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  images: {
    deviceSizes: [640, 960, 1080, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  async rewrites() {
    return [
      // Browsers and crawlers ask for /favicon.ico even when the page links another icon.
      { source: '/favicon.ico', destination: '/favicon/favicon.ico' },
    ];
  },
};

export default nextConfig;
