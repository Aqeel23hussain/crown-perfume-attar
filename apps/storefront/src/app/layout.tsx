import type { Metadata } from 'next';
import './globals.css';
import { LayoutShell } from '../components/layout-shell';

export const metadata: Metadata = {
  title: 'Crown Perfume & Attar | Royal Arabian Fragrances from Madina Sharif',
  description:
    'Experience pure Dehn Al Oudh, Musk Tahara, and Royal Taif Rose. An immersive virtual 3D boutique and conventional luxury fragrance shopping with pan-India delivery.',
  keywords: [
    'Crown Perfume',
    'Attar',
    'Dehn Al Oudh',
    'Madina Sharif',
    'Musk Tahara',
    'Taif Rose',
    'Bakhoor',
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
