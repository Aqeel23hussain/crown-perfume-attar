import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app';

  const perfumes = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'perfume_50ml');
  const attars = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'attar_10ml');
  const combos = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'combo_offer');

  const fmt = (item: (typeof SIGNATURE_FRAGRANCES)[number]) => {
    const price = Math.round((item.variants[0]?.priceInPaise ?? 0) / 100);
    return `- ${item.product.posterName} — ₹${price} (${item.variants[0]?.format ?? ''}): ${item.product.subtitle} — ${baseUrl}/products/${item.product.slug}`;
  };

  const body = [
    '# Crown Perfume & Attar',
    '',
    '> A fragrance house in Ahmedabad, Gujarat offering perfumes and attar products through WhatsApp-first enquiries. Displayed prices are indicative; availability, final price and delivery terms are confirmed by the owner.',
    '',
    '## Quick Facts',
    '- Business Name: Crown Perfume & Attar',
    '- Location: Ahmedabad, Gujarat, India',
    '- Promoted By: Saiyed Mohammed Faizan',
    '- WhatsApp & Call: +91 9825140115 (https://wa.me/919825140115)',
    '- Instagram: https://www.instagram.com/saiyedfaizan23/',
    '- Enquiry Model: WhatsApp-first; no online checkout or payment collection on this website.',
    '- Delivery: Availability, supported locations, charges and dispatch timeline are confirmed directly by the owner.',
    `- Updated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    `## 50ml Spray Perfumes (${perfumes.length} catalogue entries)`,
    ...perfumes.map(fmt),
    '',
    `## Attar Products (${attars.length} catalogue entries)`,
    ...attars.map(fmt),
    '',
    '## Combo Offers',
    ...combos.map(fmt),
    '',
    '## Common Questions',
    '- **How do I enquire?** Add items to the Enquiry Bag and tap Enquire via WhatsApp. The owner confirms availability, final price, delivery options and charges, and payment terms.',
    '- **Are the products alcohol-free?** Contact the owner for product-specific formulation and ingredient confirmation.',
    '- **Is nationwide delivery guaranteed?** The website does not make a nationwide delivery promise. Supported locations, charges and timelines are confirmed directly on WhatsApp.',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
