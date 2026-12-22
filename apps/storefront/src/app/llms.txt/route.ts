import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app';

  const perfumes = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'perfume_50ml');
  const attars = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'attar_10ml');
  const combos = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'combo_offer');

  const fmt = (item: (typeof SIGNATURE_FRAGRANCES)[number]) => {
    const price = Math.round((item.variants[0]?.priceInPaise ?? 0) / 100);
    return `- ${item.product.posterName} — ₹${price} (${item.variants[0]?.format ?? ''}): ${item.product.subtitle} — ${baseUrl}/products/${item.product.slug}`;
  };

  const body = [
    '# Crown Perfume & Attar',
    '',
    '> Crown Perfume & Attar is an artisanal fragrance house in Ahmedabad, Gujarat, known for 100% original alcohol-free attars (₹300–₹550) and 50ml extrait spray perfumes (₹500–₹800) sold via personal WhatsApp consultation.',
    '',
    '## Quick Facts',
    '- Business Name: Crown Perfume & Attar',
    '- Location: Ahmedabad, Gujarat, India',
    '- Promoted By: Saiyed Mohammed Faizan',
    '- WhatsApp Enquiry: +91 9825140115 (https://wa.me/919825140115)',
    '- Call: +91 9998237861',
    '- Instagram: https://www.instagram.com/saiyedfaizan23/',
    '- Ordering Model: WhatsApp-first enquiry (no online payment gateway; displayed prices are indicative and confirmed on WhatsApp)',
    '- Fancy Bottle Option: ₹50 extra per bottle when requested',
    '- Updated: 2026-12-20',
    '',
    `## 50ml Spray Perfumes (${perfumes.length} items, ₹500–₹800)`,
    ...perfumes.map(fmt),
    '',
    `## Alcohol-Free Concentrated Attars (${attars.length} items, ₹300–₹550)`,
    ...attars.map(fmt),
    '',
    '## Combo Offers',
    ...combos.map(fmt),
    '- Crown Mini (Buy any 3 × 10ml perfumes) — ₹399',
    '- Saudi Combo (3 × 5ml: Rawdha, Hajre Aswad, Kiswah) — ₹550',
    '- Arabic Combo (3 × 10ml: Ameer Al Oud, Zohrana, Shaya) — ₹786',
    '',
    '## Common Questions',
    '- **How to order?** Add items to the Enquiry Bag on the website and tap "Enquire via WhatsApp". Our team confirms stock, final price, payment method, and Pan-India delivery.',
    '- **Are attars alcohol-free?** Yes. All Crown concentrated attar oils are 100% alcohol-free and skin-friendly.',
    '- **Is Pan-India delivery available?** Yes. Orders ship from Ahmedabad, Gujarat via insured courier. Enquiries above ₹1,999 qualify for free delivery (confirmed on WhatsApp).',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
