import type { MetadataRoute } from 'next';

import { clubDetails } from '@/lib/clubDetails';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: clubDetails.name,
    short_name: 'Jack Army',
    description: clubDetails.description,
    start_url: '/',
    display: 'standalone',
    theme_color: '#000000',
    background_color: '#ffffff',
    icons: [
      { src: '/icons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
