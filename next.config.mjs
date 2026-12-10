/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  // Static HTML export to ./out (replaces the removed `next export` command)
  output: 'export',
  images: {
    loader: 'custom',
    deviceSizes: [640, 960, 1080, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  transpilePackages: ['next-image-export-optimizer'],
  env: {
    nextImageExportOptimizer_imageFolderPath: 'public/images',
    nextImageExportOptimizer_exportFolderPath: 'out',
    nextImageExportOptimizer_quality: '75',
    nextImageExportOptimizer_storePicturesInWEBP: 'true',
    nextImageExportOptimizer_exportFolderName: 'nextImageExportOptimizer',
    nextImageExportOptimizer_generateAndUseBlurImages: 'true',
    nextImageExportOptimizer_remoteImageCacheTTL: '0',
  },
};

export default nextConfig;
