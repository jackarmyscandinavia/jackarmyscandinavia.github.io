/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  images: {
    deviceSizes: [640, 960, 1080, 1920],
    imageSizes: [64, 128, 256, 384],
    // AVIF is often a third smaller than WebP for photos; browsers without it get WebP.
    formats: ['image/avif', 'image/webp'],
    // Images in public/ have no hash in their address, so by default resized copies are kept for only 4 hours.
    // Keep them for 30 days: to change an image, add it under a new file name rather than replacing the old one.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Sveltia CMS is a static page in public/admin/.
  async redirects() {
    return [{ source: '/admin', destination: '/admin/index.html', permanent: false }];
  },
};

export default nextConfig;
