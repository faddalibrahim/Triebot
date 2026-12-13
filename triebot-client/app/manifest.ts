import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Triebot',
    short_name: 'Triebot',
    description: 'The word game Ghost, against a bot that almost never loses.',
    start_url: '/',
    display: 'standalone',
    background_color: '#181A20',
    theme_color: '#181A20',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/logo-mark-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/logo-mark-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
