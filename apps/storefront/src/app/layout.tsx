import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LayoutShell } from '../components/layout-shell';
import { PwaInstallPrompt } from '../components/pwa-install-prompt';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app'),
  title: 'Attars & 50ml Perfumes | Crown Perfume & Attar',
  description:
    'Explore perfumes and attar products in Ahmedabad, Gujarat. WhatsApp-first enquiries; displayed prices are indicative and availability, final price and delivery terms are confirmed by the owner.',
  alternates: {
    canonical: '/',
  },
  manifest: '/manifest.webmanifest',
  applicationName: 'Crown Perfume & Attar',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Crown' },
  formatDetection: { telephone: false },
  openGraph: {
    title: 'Attars & 50ml Perfumes | Crown Perfume & Attar',
    description:
      'Perfume and attar products in Ahmedabad, Gujarat. Enquire on WhatsApp to confirm availability, final price and delivery details.',
    type: 'website',
    locale: 'en_IN',
  },
  keywords: [
    'Crown Perfume & Attar',
    'Crown Perfume',
    'Attar Ahmedabad',
    'Ameer Al Oud',
    'Hajre Aswad',
    'Zohrana',
    'Kiswah',
    'Hawas 9',
    'Hawas 6',
    'Vampire Blood',
    'Millionnaire',
    'Legend 7',
    'SRK',
    'CA 5',
    'Mukhalat',
    'Rawdha',
    'Crown Imperial 786',
    'Saiyed Mohammed Faizan',
  ],
};

export const viewport: Viewport = { themeColor: '#041812' };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="icon" href="/crown-pwa-icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/crown-pwa-icon-180.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Crown Perfume & Attar',
              description:
                'Crown Perfume & Attar is a fragrance business in Ahmedabad, Gujarat offering perfume and attar products through WhatsApp-first enquiries. Availability, final price and delivery terms are confirmed by the owner.',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app',
              telephone: '+91-9825140115',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Ahmedabad',
                addressRegion: 'Gujarat',
                addressCountry: 'IN',
              },
              sameAs: [
                'https://www.instagram.com/saiyedfaizan23/',
                'https://wa.me/919825140115',
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] antialiased selection:bg-[var(--color-gold)]/30">
        <LayoutShell>{children}</LayoutShell>
        <PwaInstallPrompt />
      </body>
    </html>
  );
}
