import { Metadata } from 'next';
import VirtualBoutiquePage from '../boutique/page';

export const metadata: Metadata = {
  title: 'Crown Virtual Fragrance World | 3D Flagship Boutique',
  description:
    'Step into the Crown Virtual Fragrance World inspired by the historic perfume boutiques of Madina Sharif. Explore crystal flacons, discover pure attar tolas, and shop directly inside the 3D boutique.',
  openGraph: {
    title: 'Crown Virtual Fragrance World | 3D Flagship Boutique',
    description:
      'Explore Crown Perfume & Attar in an immersive 3D digital flagship experience. Walk through the gallery, inspect fragrance pyramids, and customize your royal attar trio.',
  },
};

export default function WorldPage() {
  return <VirtualBoutiquePage />;
}
