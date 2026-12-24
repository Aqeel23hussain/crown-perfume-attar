import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

const perfumes = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'perfume_50ml');
const attars = SIGNATURE_FRAGRANCES.filter((i) => i.product.category === 'attar_10ml');

const fmt = (paise: number) => `₹${Math.round(paise / 100)}`;

export const KNOWLEDGE_LEDGER = {
  brand: 'Crown Perfume & Attar',
  owner: 'Saiyed Mohammed Faizan',
  location: 'Ahmedabad, Gujarat, India',
  whatsapp: '9825140115',
  whatsappIntl: '+91 9825140115',
  whatsappUrl: 'https://wa.me/919825140115',
  phone: '9825140115',
  instagram: '@saiyedfaizan23',
  policy: {
    model: 'WhatsApp-first enquiry (no online payment gateway, no website checkout, no GST invoice).',
    fancyBottleExtraInr: 50,
    freeDeliveryThresholdInr: 1999,
    shipping: 'Pan-India carefully packed courier dispatch from Ahmedabad, Gujarat. Payment options, delivery charge, dispatch timeline, and damaged/leaking bottle assistance are confirmed on WhatsApp.',
  },
  counts: {
    perfumes: perfumes.length,
    attars: attars.length,
    total: perfumes.length + attars.length,
  },
  combos: [
    {
      name: 'Crown Mini',
      price: '₹399',
      details: 'Buy any 3 × 10ml spray perfumes from our collection.',
    },
    {
      name: 'Saudi Combo',
      price: '₹550',
      details: '3 × 5ml devotional attars: Rawdha, Hajre Aswad, Kiswah.',
    },
    {
      name: 'Arabic Combo',
      price: '₹786',
      details: 'Any 3 eligible 10ml alcohol-free attars from the ₹300–₹350 range (e.g., Ameer Al Oud, Zohrana, Shaya). ₹400+ attars quoted separately on WhatsApp.',
    },
  ],
  perfumes: perfumes.map((i) => ({
    name: i.product.posterName,
    slug: i.product.slug,
    price: fmt(i.variants[0]?.priceInPaise ?? 0),
    format: i.variants[0]?.format ?? '50ml',
    notes: i.product.subtitle,
  })),
  attars: attars.map((i) => ({
    name: i.product.posterName,
    slug: i.product.slug,
    price: fmt(i.variants[0]?.priceInPaise ?? 0),
    format: i.variants[0]?.format ?? '10ml Attar',
    notes: i.product.subtitle,
  })),
} as const;

export type ConciergeLang = 'en' | 'hi' | 'gu';

export function buildLedgerReply(
  query: string,
  lang: ConciergeLang = 'en'
): {
  specialist: string;
  text: string;
  recommendationSlug?: string;
} {
  const q = query.toLowerCase();

  if (q.includes('return') || q.includes('refund') || q.includes('damage') || q.includes('broken') || q.includes('leak') || q.includes('वापसी') || q.includes('रिफंड') || q.includes('રિટર્ન') || q.includes('રિફંડ')) {
    const map: Record<ConciergeLang, string> = {
      en: 'For damaged or leaking bottles, please record an unboxing video if possible and send photos + details on WhatsApp (9825140115), preferably within 48 hours. Alternative reasonable evidence is accepted; claims are never auto-denied solely for missing video. All refunds/replacements are reviewed by the owner.',
      hi: 'क्षतिग्रस्त या लीक बोतल के लिए संभव हो तो अनबॉक्सिंग वीडियो और फोटो 48 घंटे के भीतर WhatsApp (9825140115) पर भेजें। वीडियो न होने पर भी उचित अन्य सबूत स्वीकार किए जाते हैं। सभी रिफंड/रिप्लेसमेंट की समीक्षा ओनर द्वारा की जाती है।',
      gu: 'તૂટેલી કે લીક બોટલ માટે શક્ય હોય તો અનબોક્સિંગ વિડિયો અને ફોટા 48 કલાકમાં WhatsApp (9825140115) પર મોકલો. વિડિયો ન હોય તો પણ યોગ્ય અન્ય પુરાવા સ્વીકારવામાં આવે છે. બધા રિફંડ/રિપ્લેસમેન્ટની સમીક્ષા ઓનર દ્વારા થાય છે.',
    };
    return { specialist: 'Returns & Damage Policy', text: map[lang] };
  }

  if (q.includes('ship') || q.includes('charge') || q.includes('fee') || q.includes('timing') || q.includes('शिपिंग') || q.includes('डिलीवरी') || q.includes('શિપિંગ') || q.includes('ડિલિવરી')) {
    const map: Record<ConciergeLang, string> = {
      en: 'Shipping charges and delivery estimates will be confirmed by Crown before your purchase is accepted. Dispatch time and delivery time are shared separately on WhatsApp (9825140115). No hidden charges.',
      hi: 'शिपिंग शुल्क और डिलीवरी समय की पुष्टि खरीदारी स्वीकार होने से पहले WhatsApp (9825140115) पर की जाती है। डिस्पैच और डिलीवरी समय अलग से बताए जाते हैं। कोई छिपा शुल्क नहीं।',
      gu: 'શિપિંગ ચાર્જ અને ડિલિવરી સમયની પુષ્ટિ ખરીદી સ્વીકારતાં પહેલાં WhatsApp (9825140115) પર કરવામાં આવે છે. ડિસ્પેચ અને ડિલિવરી સમય અલગથી જણાવાય છે. કોઈ છુપાયેલો ચાર્જ નથી.',
    };
    return { specialist: 'Shipping Policy', text: map[lang] };
  }

  // Direct product lookup against real catalog
  const match = [...KNOWLEDGE_LEDGER.perfumes, ...KNOWLEDGE_LEDGER.attars].find((item) =>
    q.includes(item.name.toLowerCase())
  );
  if (match) {
    return {
      specialist: 'Catalog Desk',
      text: `${match.name} (${match.format}) is displayed at ${match.price}. Notes: ${match.notes}. Fancy bottle option is ₹${KNOWLEDGE_LEDGER.policy.fancyBottleExtraInr} extra. Confirm stock and final quote on WhatsApp (${KNOWLEDGE_LEDGER.whatsapp}).`,
      recommendationSlug: match.slug,
    };
  }

  if (q.includes('combo') || q.includes('786') || q.includes('399') || q.includes('550') || q.includes('offer') || q.includes('mini') || q.includes('arabic') || q.includes('saudi')) {
    return {
      specialist: 'Combo Offers Desk',
      text: `Our 3 combos:\n• Crown Mini — ₹399 (any 3 × 10ml perfumes)\n• Saudi Combo — ₹550 (3 × 5ml: Rawdha, Hajre Aswad, Kiswah)\n• Arabic Combo — ₹786 (any 3 × 10ml attars like Ameer Al Oud, Zohrana, Shaya).\nFancy bottle option is ₹50 extra. Enquire on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`,
      recommendationSlug: 'premium-attar-combo-3-attar-10ml',
    };
  }

  if (q.includes('fancy') || q.includes('bottle')) {
    return {
      specialist: 'Packaging Desk',
      text: `Standard bottle is included in the displayed price. Fancy bottle presentation is ₹${KNOWLEDGE_LEDGER.policy.fancyBottleExtraInr} extra per bottle (confirmed on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}).`,
    };
  }

  if (q.includes('spiritual') || q.includes('prayer') || q.includes('kaaba') || q.includes('kiswah') || q.includes('keswa') || q.includes('aswad') || q.includes('rawdha')) {
    return {
      specialist: 'Attar Specialist',
      text: 'All attars are 100% alcohol-free. For prayer & gifting: Hajre Aswad (₹300), Kiswah (₹300), Rawdha (₹350), and Saudi Combo 3 × 5ml (₹550).',
      recommendationSlug: 'hajre-aswad-attar-10ml',
    };
  }

  if (q.includes('oud') || q.includes('ameer') || q.includes('white oud') || q.includes('purple')) {
    return {
      specialist: 'Attar Specialist',
      text: 'Oud attars (10ml, alcohol-free): Ameer Al Oud (₹300), Purple Oud (₹300), White Oud (₹350). Add any 3 attars to the Arabic Combo for ₹786.',
      recommendationSlug: 'ameer-al-oud-attar-10ml',
    };
  }

  if (q.includes('perfume') || q.includes('spray') || q.includes('hawas') || q.includes('fresh') || q.includes('summer') || q.includes('legend')) {
    const list = KNOWLEDGE_LEDGER.perfumes.slice(0, 6).map((p) => `${p.name} (${p.price})`).join(', ');
    return {
      specialist: 'Perfume Specialist',
      text: `We have ${KNOWLEDGE_LEDGER.counts.perfumes} spray perfumes (50ml, ₹500–₹800), including: ${list}. Fancy bottle is ₹50 extra.`,
      recommendationSlug: 'hawas-al-bahr-perfume-50ml',
    };
  }

  if (q.includes('delivery') || q.includes('shipping') || q.includes('india') || q.includes('contact') || q.includes('whatsapp') || q.includes('phone') || q.includes('instagram')) {
    return {
      specialist: 'Support Desk',
      text: `Located in ${KNOWLEDGE_LEDGER.location}. ${KNOWLEDGE_LEDGER.policy.shipping} Enquiries above ₹${KNOWLEDGE_LEDGER.policy.freeDeliveryThresholdInr} qualify for free delivery. WhatsApp: ${KNOWLEDGE_LEDGER.whatsapp} | Call: ${KNOWLEDGE_LEDGER.phone} | Instagram: ${KNOWLEDGE_LEDGER.instagram}.`,
    };
  }

  if (q.includes('price') || q.includes('discount') || q.includes('refund') || q.includes('pay') || q.includes('gst')) {
    return {
      specialist: 'Policy Gate',
      text: `${KNOWLEDGE_LEDGER.policy.model} Perfumes: ₹500–₹800 (50ml). Attars: ₹300–₹550. Fancy bottle: +₹50. Confirm final quote on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`,
    };
  }

  return {
    specialist: 'Crown Concierge',
    text: `Welcome to ${KNOWLEDGE_LEDGER.brand} (${KNOWLEDGE_LEDGER.location}). We offer ${KNOWLEDGE_LEDGER.counts.perfumes} spray perfumes (50ml, ₹500–₹800), ${KNOWLEDGE_LEDGER.counts.attars} alcohol-free attars (₹300–₹550), Crown Mini (₹399), Saudi Combo (₹550), and Arabic Combo (₹786). Fancy bottle is ₹50 extra. Ask any product name or tap WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`,
  };
}
