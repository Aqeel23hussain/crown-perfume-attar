import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';
import { ProductDetailClient } from './product-detail-client';

export function generateStaticParams() {
  return SIGNATURE_FRAGRANCES.map((item) => ({
    slug: item.product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = SIGNATURE_FRAGRANCES.find((f) => f.product.slug === slug);
  if (!item) return {};

  const priceINR = Math.round((item.variants[0]?.priceInPaise ?? 0) / 100);
  const title = `${item.product.posterName} (₹${priceINR}) | Crown Perfume & Attar`;
  const description = `${item.product.posterName} — ${item.product.subtitle}. Displayed price ₹${priceINR}. Enquire on WhatsApp (9825140115) for availability and Pan-India dispatch.`;

  return {
    title,
    description,
    alternates: { canonical: `/products/${slug}` },
    openGraph: {
      title,
      description,
      images: [{ url: item.product.imageUrl, alt: item.product.posterName }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = SIGNATURE_FRAGRANCES.find((f) => f.product.slug === slug);
  if (!item) notFound();

  const priceINR = Math.round((item.variants[0]?.priceInPaise ?? 0) / 100);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app';

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.product.posterName,
    description: item.product.description,
    image: `${baseUrl}${item.product.imageUrl}`,
    brand: { '@type': 'Brand', name: 'Crown Perfume & Attar' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: priceINR,
      availability: 'https://schema.org/InStock',
      url: `${baseUrl}/products/${slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient slug={slug} />
    </>
  );
}
