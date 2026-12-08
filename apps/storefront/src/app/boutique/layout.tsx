import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Virtual 3D Boutique | Crown Perfume & Attar',
  description:
    'Explore Crown Perfume & Attar in an interactive 3D Arabian fragrance salon. Inspect 50ml perfumes, 10ml pure attars, and our ₹786 Trio Set.',
};

export default function BoutiqueLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
