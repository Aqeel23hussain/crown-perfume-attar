import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

const perfumes = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'perfume_50ml');
const attars = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'attar_10ml');
const combos = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'combo_offer');

const fmt = (paise: number) => `₹${Math.round(paise / 100)}`;

const mapProduct = (item: (typeof SIGNATURE_FRAGRANCES)[number]) => ({
  name: item.product.posterName,
  slug: item.product.slug,
  price: fmt(item.variants[0]?.priceInPaise ?? 0),
  format: item.variants[0]?.format ?? '',
  notes: item.product.subtitle,
});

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
    model: 'WhatsApp-first enquiry. No online checkout or payment collection on this website.',
    delivery:
      'Delivery availability, supported locations, charges and dispatch timeline are confirmed directly by the owner on WhatsApp. The website does not promise nationwide delivery.',
    displayedPrices: 'Catalogue prices are indicative. The owner confirms the final quote and current availability.',
  },
  counts: {
    perfumes: perfumes.length,
    attars: attars.length,
    combos: combos.length,
    total: SIGNATURE_FRAGRANCES.length,
  },
  combos: combos.map(mapProduct),
  perfumes: perfumes.map(mapProduct),
  attars: attars.map(mapProduct),
} as const;

export function buildLedgerReply(query: string): {
  specialist: string;
  text: string;
  recommendationSlug?: string;
} {
  const q = query.toLowerCase();
  const catalogue = [...KNOWLEDGE_LEDGER.perfumes, ...KNOWLEDGE_LEDGER.attars, ...KNOWLEDGE_LEDGER.combos];

  const match = catalogue.find((item) =>
    q.includes(item.name.toLowerCase()) || q.includes(item.slug.toLowerCase())
  );

  if (match) {
    return {
      specialist: 'Catalog Desk',
      text: `${match.name} (${match.format}) has a displayed catalogue price of ${match.price}. ${match.notes}. Please confirm current availability, final price and delivery options with the owner on WhatsApp (${KNOWLEDGE_LEDGER.whatsapp}).`,
      recommendationSlug: match.slug,
    };
  }

  if (q.includes('combo') || q.includes('offer') || q.includes('786')) {
    const list = KNOWLEDGE_LEDGER.combos
      .map((item) => `• ${item.name} — ${item.price} (${item.format})`)
      .join('\n');
    return {
      specialist: 'Combo Offers Desk',
      text: KNOWLEDGE_LEDGER.combos.length
        ? `Current catalogue combo offer(s):\n${list}\nPlease confirm availability and final details on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`
        : `Please contact the owner on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp} for current offers.`,
      recommendationSlug: KNOWLEDGE_LEDGER.combos[0]?.slug,
    };
  }

  if (q.includes('fancy') || q.includes('bottle') || q.includes('packaging')) {
    return {
      specialist: 'Packaging Desk',
      text: `Please contact the owner on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp} to confirm available packaging options and any additional charges.`,
    };
  }

  if (q.includes('alcohol') || q.includes('ingredient') || q.includes('formulation') || q.includes('prayer') || q.includes('spiritual')) {
    return {
      specialist: 'Product Information Desk',
      text: `Please ask the owner to confirm the formulation, ingredients and usage suitability of the specific product before purchase. WhatsApp: ${KNOWLEDGE_LEDGER.whatsapp}.`,
    };
  }

  if (q.includes('oud') || q.includes('ameer') || q.includes('white oud') || q.includes('purple')) {
    const list = KNOWLEDGE_LEDGER.attars
      .filter((item) => /oud/i.test(item.name))
      .map((item) => `${item.name} (${item.price})`)
      .join(', ');
    return {
      specialist: 'Attar Specialist',
      text: list
        ? `Oud options currently listed in the catalogue: ${list}. Confirm availability and final quote on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`
        : `Please ask the owner about current oud options on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`,
      recommendationSlug: KNOWLEDGE_LEDGER.attars.find((item) => /oud/i.test(item.name))?.slug,
    };
  }

  if (q.includes('perfume') || q.includes('spray') || q.includes('hawas') || q.includes('fresh') || q.includes('summer') || q.includes('legend')) {
    const list = KNOWLEDGE_LEDGER.perfumes.slice(0, 6).map((item) => `${item.name} (${item.price})`).join(', ');
    return {
      specialist: 'Perfume Specialist',
      text: `The catalogue currently lists ${KNOWLEDGE_LEDGER.counts.perfumes} spray perfumes (50ml), including: ${list}. Displayed prices are indicative; confirm availability and the final quote on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`,
      recommendationSlug: KNOWLEDGE_LEDGER.perfumes[0]?.slug,
    };
  }

  if (q.includes('delivery') || q.includes('shipping') || q.includes('india') || q.includes('contact') || q.includes('whatsapp') || q.includes('phone') || q.includes('instagram')) {
    return {
      specialist: 'Support Desk',
      text: `Located in ${KNOWLEDGE_LEDGER.location}. ${KNOWLEDGE_LEDGER.policy.delivery} WhatsApp: ${KNOWLEDGE_LEDGER.whatsapp} | Call: ${KNOWLEDGE_LEDGER.phone} | Instagram: ${KNOWLEDGE_LEDGER.instagram}.`,
    };
  }

  if (q.includes('price') || q.includes('discount') || q.includes('refund') || q.includes('pay') || q.includes('gst') || q.includes('tax')) {
    return {
      specialist: 'Policy Gate',
      text: `${KNOWLEDGE_LEDGER.policy.model} ${KNOWLEDGE_LEDGER.policy.displayedPrices} Payment methods, tax documentation and any return/refund terms must be confirmed with the owner on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`,
    };
  }

  return {
    specialist: 'Crown Concierge',
    text: `Welcome to ${KNOWLEDGE_LEDGER.brand} (${KNOWLEDGE_LEDGER.location}). The current catalogue lists ${KNOWLEDGE_LEDGER.counts.perfumes} spray perfumes, ${KNOWLEDGE_LEDGER.counts.attars} attar products and ${KNOWLEDGE_LEDGER.counts.combos} combo offers. ${KNOWLEDGE_LEDGER.policy.displayedPrices} Ask about any product or contact the owner on WhatsApp ${KNOWLEDGE_LEDGER.whatsapp}.`,
  };
}
