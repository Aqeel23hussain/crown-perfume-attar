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
  const description = `${item.product.posterName} — ${item.product.subtitle}. Displayed price ₹${priceINR}. Enquire on WhatsApp (9825140115) for availability, final quote and delivery options.`;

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

  const name = item.product.posterName;
  const format = item.variants[0]?.format ?? '';
  const priceINR = Math.round((item.variants[0]?.priceInPaise ?? 0) / 100);
  const isAttar = item.product.category === 'attar_10ml';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app';
  const topNotes = item.product.notes.top.join(', ');
  const heartNotes = item.product.notes.heart.join(', ');
  const baseNotes = item.product.notes.base.join(', ');

  const productFaqs = [
    {
      q: `What is the price of ${name} at Crown Perfume & Attar?`,
      a: `${name} (${format}) has a displayed price of ₹${priceINR} at Crown Perfume & Attar. This price is indicative—message +91 9825140115 on WhatsApp to confirm final availability and pricing.`,
    },
    {
      q: `What does ${name} smell like?`,
      a: `${name} belongs to the ${item.product.olfactoryFamily} family. It opens with ${topNotes}, develops into ${heartNotes}, and settles on ${baseNotes}.${isAttar ? ' Ask our team to confirm formulation and usage details.' : ''}`,
    },
    {
      q: `How do I enquire about ${name}?`,
      a: `Add ${name} to your Enquiry Bag and tap "Enquire via WhatsApp" (+91 9825140115). Our team confirms availability, final quote, delivery options and charges, and payment terms personally.`,
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name,
        description: item.product.description,
        image: `${baseUrl}${item.product.imageUrl}`,
        brand: { '@type': 'Brand', name: 'Crown Perfume & Attar' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: priceINR,
          url: `${baseUrl}/products/${slug}`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: productFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ProductDetailClient slug={slug} />

      {/* SSR AEO Quick-Answer & FAQ Block (Extractable by Answer Engines) */}
      <section
        aria-label={`Quick answers about ${name}`}
        className="border-t border-[#C5A059]/20 bg-[#03120d] py-12 px-4 sm:px-6 lg:px-8 text-[#FDFBF7]"
      >
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#06231A]/70 p-5 sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
              Quick Answer • {name}
            </p>
            <p className="text-sm leading-relaxed text-white/90">
              <strong>{name}</strong> ({format}) by Crown Perfume &amp; Attar has a displayed price of <strong>₹{priceINR}</strong>.
              It features {topNotes} over {heartNotes} and {baseNotes}.
              {isAttar ? ' Contact our team to confirm product-specific formulation and ingredient details.' : ''} Enquire on WhatsApp (9825140115) for availability and delivery options.
            </p>
          </div>

          <div className="space-y-3">
            {productFaqs.map((f) => (
              <details
                key={f.q}
                open
                className="rounded-xl border border-[#C5A059]/20 bg-black/40 p-4"
              >
                <summary className="cursor-pointer font-serif text-base font-semibold text-white">
                  {f.q}
                </summary>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/75">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
