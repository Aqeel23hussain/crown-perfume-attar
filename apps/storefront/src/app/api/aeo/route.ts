import { NextResponse } from 'next/server';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app';

  const payload = {
    entity: {
      name: 'Crown Perfume & Attar',
      description:
        'Crown Perfume & Attar is an artisanal fragrance house in Ahmedabad, Gujarat, known for 100% original alcohol-free attars (₹300–₹550) and 50ml extrait spray perfumes (₹500–₹800) sold via personal WhatsApp consultation.',
      location: 'Ahmedabad, Gujarat, India',
      whatsapp: '+91-9825140115',
      call: '+91-9998237861',
      instagram: 'https://www.instagram.com/saiyedfaizan23/',
      website: baseUrl,
      businessModel: 'whatsapp-enquiry-only',
      updated: '2026-12-20',
    },
    ranges: {
      perfumes50ml: { minINR: 500, maxINR: 800, count: SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'perfume_50ml').length },
      attars: { minINR: 300, maxINR: 550, count: SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'attar_10ml').length },
      combo786INR: 786,
      islamicTrio5mlINR: 550,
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
        q: 'What is the price of perfumes and attars at Crown Perfume & Attar?',
        a: '50ml spray perfumes range from ₹500 to ₹800. Alcohol-free concentrated attars range from ₹300 to ₹550. The 3-Attar Gift Box is ₹786 and the 5ml Islamic Attar Trio is ₹550.',
      },
      {
        q: 'How do I buy from Crown Perfume & Attar?',
        a: 'Select items on the website and tap "Enquire via WhatsApp" (+91 9825140115). Availability, final price, payment method, and Pan-India delivery are confirmed directly on WhatsApp.',
      },
      {
        q: 'Are Crown attars alcohol-free?',
        a: 'Yes. All Crown concentrated attar oils are 100% alcohol-free and suitable for daily wear and prayer.',
      },
    ],
  };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
