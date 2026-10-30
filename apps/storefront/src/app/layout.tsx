import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Crown Perfume & Attar | Pure Arabian Luxury from Madina Sharif',
  description: 'Experience pure Dehn Al Oudh, Musk Tahara, and Royal Taif Rose. An immersive virtual 3D boutique and conventional luxury fragrance shopping.',
  keywords: ['Attar', 'Oud', 'Perfume', 'Arabian Perfume', 'Madina Sharif', 'Musk Tahara', 'Dehn Al Oudh'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FBF9F4] text-[#1A120B] antialiased flex flex-col selection:bg-[#C5A059]/30">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 bg-[#06231A]/95 text-[#FBF9F4] backdrop-blur-md border-b border-[#C5A059]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            {/* Brand Logo & Madina Sharif Heritage Title */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full border border-[#C5A059] flex items-center justify-center bg-[#0B3026] text-[#C5A059] group-hover:scale-105 transition-transform">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5m14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-widest uppercase text-[#FBF9F4] font-semibold">
                  Crown
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#C5A059] -mt-1">
                  Perfume & Attar · Madina
                </span>
              </div>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm tracking-wider uppercase font-medium">
              <Link href="/" className="hover:text-[#C5A059] transition-colors">
                Boutique
              </Link>
              <Link href="/#fragrances" className="hover:text-[#C5A059] transition-colors">
                Collection
              </Link>
              <Link href="/#story" className="hover:text-[#C5A059] transition-colors">
                Heritage
              </Link>
              <Link href="/design-system" className="text-[#C5A059] hover:underline">
                Design System Catalog
              </Link>
            </nav>

            {/* Quick Actions */}
            <div className="flex items-center gap-4">
              <Link
                href="/#fragrances"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded border border-[#C5A059]/50 text-[#C5A059] text-xs font-medium uppercase tracking-wider hover:bg-[#C5A059]/10 transition-colors"
              >
                <span>Shop Catalogue</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Luxury Arabian Footer */}
        <footer className="bg-[#06231A] text-[#FBF9F4] border-t border-[#C5A059]/30 pt-16 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-[#C5A059]/20">
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-[#C5A059]">Crown Perfume & Attar</h3>
                <p className="text-sm text-[#FBF9F4]/70 leading-relaxed">
                  Pure traditional perfumery inspired by the ancient markets of Madina Sharif. Distilled with pure botanicals, Cambodian oudh, and natural amber.
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-4">
                  Signature Blends
                </h4>
                <ul className="space-y-2 text-sm text-[#FBF9F4]/80">
                  <li>Dehn Al Oudh Al-Maliki</li>
                  <li>Musk Tahara Al-Safwa</li>
                  <li>Ward Taifi Royal</li>
                  <li>Mukhallat Madina</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-4">
                  Customer Assistance
                </h4>
                <ul className="space-y-2 text-sm text-[#FBF9F4]/80">
                  <li>Pan-India Pincode Delivery</li>
                  <li>WhatsApp Order Concierge</li>
                  <li>Pure Oil Care & Longevity</li>
                  <li>Authenticity Guarantee</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold mb-4">
                  Direct Verification
                </h4>
                <p className="text-xs text-[#FBF9F4]/60 leading-relaxed mb-3">
                  All orders verified server-side with integer paise precision and official gateway evidence.
                </p>
                <div className="inline-flex items-center gap-2 text-xs text-[#C5A059]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>24/7 Crown Operations Active</span>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FBF9F4]/50">
              <p>© 2026 Crown Perfume & Attar. All rights reserved. Handcrafted for connoisseurs.</p>
              <p className="mt-2 sm:mt-0">Zero-Fixed-Cost Architecture · Cloudflare Edge Verified</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
