import type { Metadata } from 'next';
import './globals.css';
import { LayoutShell } from '../components/layout-shell';

export const metadata: Metadata = {
  title: 'Crown Perfume & Attar | Original Fragrance For Every Moment',
  description:
    'Crown Perfume & Attar: Royal Fragrance, Timeless Elegance, and Luxury in Every Spray. Pure concentrated 10ml attars and 50ml perfumes with Pan-India doorstep delivery. WhatsApp: 9825140115.',
  keywords: [
    'Crown Perfume & Attar',
    'Crown Perfume',
    'Attar',
    'Ameer Al Oud',
    'Hajre Aswad',
    'Zohrana',
    'Keswa',
    'Rasasi Hawas',
    'Ultra Male',
    'Crown Imperial 786',
    'Saiyed Mohammed Faizan',
    'Pure Perfume Oil',
    'Virtual 3D Boutique',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] antialiased selection:bg-[var(--color-gold)]/30">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
