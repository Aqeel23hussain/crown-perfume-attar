import type { Metadata } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';
import { LayoutShell } from '../components/layout-shell';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app'),
  title: 'Original Attars & 50ml Perfumes | Crown Perfume & Attar',
  description:
    'Shop 100% original alcohol-free attars (₹300-₹550) & 50ml perfumes (₹500-₹800) from Crown Perfume & Attar, Ahmedabad. Enquire on WhatsApp: 9825140115.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Original Attars & 50ml Perfumes | Crown Perfume & Attar',
    description:
      '100% original alcohol-free attars (₹300-₹550) and 50ml extrait spray perfumes (₹500-₹800) in Ahmedabad, Gujarat. Enquire on WhatsApp: 9825140115.',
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
    'Alcohol-Free Attar',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark scroll-smooth ${cormorant.variable} ${montserrat.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://wa.me" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Crown Perfume & Attar',
              description:
                'Crown Perfume & Attar is an artisanal fragrance house in Ahmedabad, Gujarat, known for 100% original alcohol-free attars (₹300–₹550) and 50ml extrait spray perfumes (₹500–₹800) sold via personal WhatsApp consultation.',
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
      </body>
    </html>
  );
}
