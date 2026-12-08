import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Graphics & Shader Lab | Crown Perfume & Attar',
  description:
    'Experimental WebGL shader and 3D glass flacon rendering showcase for Crown Perfume & Attar.',
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
