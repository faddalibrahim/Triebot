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
    icons: [{ src: '/favicon.ico', sizes: '256x256', type: 'image/x-icon' }],
  };
}
