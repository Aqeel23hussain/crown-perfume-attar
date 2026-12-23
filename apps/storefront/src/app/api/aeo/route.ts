import { NextResponse } from 'next/server';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app';
  const byCategory = (category: string) =>
    SIGNATURE_FRAGRANCES.filter((item) => item.product.category === category);
  const priceRange = (items: typeof SIGNATURE_FRAGRANCES) => {
    const prices = items.flatMap((item) => item.variants.map((variant) => Math.round(variant.priceInPaise / 100)));
    return {
      count: items.length,
      minINR: prices.length ? Math.min(...prices) : null,
      maxINR: prices.length ? Math.max(...prices) : null,
    };
  };

  const perfumes = byCategory('perfume_50ml');
  const attars = byCategory('attar_10ml');
  const combos = byCategory('combo_offer');

  const payload = {
    entity: {
      name: 'Crown Perfume & Attar',
      description:
        'A fragrance house in Ahmedabad, Gujarat offering perfumes and attar products through WhatsApp-first enquiries. Displayed prices are indicative; availability, final price and delivery terms are confirmed by the owner.',
      location: 'Ahmedabad, Gujarat, India',
      whatsapp: '+91-9825140115',
      call: '+91-9825140115',
      instagram: 'https://www.instagram.com/saiyedfaizan23/',
      website: baseUrl,
      businessModel: 'whatsapp-enquiry-only',
      updated: new Date().toISOString().slice(0, 10),
    },
    ranges: {
      perfumes50ml: priceRange(perfumes),
      attars: priceRange(attars),
      comboOffers: combos.map((item) => ({
        name: item.product.posterName,
        priceINR: Math.round((item.variants[0]?.priceInPaise ?? 0) / 100),
      })),
    },
    products: SIGNATURE_FRAGRANCES.map((item) => ({
      id: item.product.id,
      name: item.product.posterName,
      category: item.product.category,
      format: item.variants[0]?.format ?? '',
      displayedPriceINR: Math.round((item.variants[0]?.priceInPaise ?? 0) / 100),
      olfactoryFamily: item.product.olfactoryFamily,
      notes: item.product.notes,
      url: `${baseUrl}/products/${item.product.slug}`,
      whatsappUrl: `https://wa.me/919825140115?text=${encodeURIComponent(`Hello Crown Perfume & Attar, I would like to enquire about ${item.product.posterName}.`)}`,
    })),
    faqs: [
      {
        q: 'How do I enquire about a product?',
        a: 'Select items on the website and tap Enquire via WhatsApp (+91 9825140115). The owner confirms current availability, final price, delivery options and charges, and payment terms directly.',
      },
      {
        q: 'How is delivery arranged?',
        a: 'Delivery availability, supported locations, charges and dispatch timeline are confirmed by the owner on WhatsApp. The website does not promise nationwide delivery.',
      },
      {
        q: 'How can I confirm product formulation or usage details?',
        a: 'Contact the owner on WhatsApp for product-specific formulation, ingredients and usage information before purchase.',
      },
    ],
  };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
