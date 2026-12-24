import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Crown Perfume & Attar',
    short_name: 'Crown',
    description: 'Explore Crown Perfume & Attar. Build your fragrance selection and enquire directly on WhatsApp.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    display_override: ['standalone', 'minimal-ui'],
    background_color: '#041812',
    theme_color: '#041812',
    lang: 'en-IN',
    categories: ['shopping', 'lifestyle'],
    icons: [
      {
        src: '/crown-pwa-icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/crown-pwa-icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/crown-pwa-icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
