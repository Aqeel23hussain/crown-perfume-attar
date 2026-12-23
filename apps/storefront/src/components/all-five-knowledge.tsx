import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';
import { MessageCircle } from 'lucide-react';

const perfumes = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'perfume_50ml');
const attars = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'attar_10ml');
const combos = SIGNATURE_FRAGRANCES.filter((item) => item.product.category === 'combo_offer');

const formatINR = (paise: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(paise / 100);

const priceRange = (items: typeof SIGNATURE_FRAGRANCES) => {
  const prices = items.flatMap((item) => item.variants.map((variant) => variant.priceInPaise));
  if (!prices.length) return 'Confirm on WhatsApp';
  return `${formatINR(Math.min(...prices))} – ${formatINR(Math.max(...prices))}`;
};

const productNames = (items: typeof SIGNATURE_FRAGRANCES) =>
  items.slice(0, 5).map((item) => item.product.posterName).join(', ');

const entitySentence =
  `Crown Perfume & Attar is a fragrance business based in Ahmedabad, Gujarat, offering ${perfumes.length} 50ml spray perfume catalogue entries and ${attars.length} attar catalogue entries through WhatsApp-first enquiries.`;

const comboSummary = combos.length
  ? combos.map((item) => `${item.product.posterName} (${formatINR(item.variants[0]?.priceInPaise ?? 0)})`).join('; ')
  : 'No combo offers are currently listed in the catalogue.';

const FAQS = [
  {
    q: 'What are the displayed prices for perfumes and attars?',
    a: `50ml spray perfumes are currently displayed in the range ${priceRange(perfumes)}. Attar products are displayed in the range ${priceRange(attars)}. Prices are indicative; the owner confirms availability and the final quote on WhatsApp (+91 9825140115).`,
  },
  {
    q: 'Which combo offers are currently listed?',
    a: `${comboSummary} Confirm current availability and eligible selections directly with the owner on WhatsApp (+91 9825140115).`,
  },
  {
    q: 'Are the products alcohol-free or suitable for a particular use?',
    a: 'Contact the owner for product-specific formulation, ingredients and usage suitability before purchase. No blanket formulation claim is made for every catalogue item.',
  },
  {
    q: 'How do I enquire about products?',
    a: 'Add products to the Enquiry Bag and tap Enquire via WhatsApp. The owner confirms current availability, final price, delivery options and charges, and payment terms directly.',
  },
  {
    q: 'How is delivery arranged?',
    a: 'Delivery availability, supported locations, charges and dispatch timeline are confirmed directly by the owner on WhatsApp. The website does not promise nationwide delivery.',
  },
];

export function AllFiveKnowledgeSection() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const rows = [
    {
      label: `50ml Spray Perfumes (${perfumes.length})`,
      price: priceRange(perfumes),
      format: '50ml spray',
      picks: productNames(perfumes),
    },
    {
      label: `Attar Products (${attars.length})`,
      price: priceRange(attars),
      format: 'Attar formats shown in catalogue',
      picks: productNames(attars),
    },
    ...combos.map((item) => ({
      label: item.product.posterName,
      price: formatINR(item.variants[0]?.priceInPaise ?? 0),
      format: item.variants[0]?.format ?? 'Combo offer',
      picks: item.product.subtitle,
    })),
  ];

  return (
    <section
      id="fragrance-guide"
      aria-label="Crown Perfume & Attar catalogue facts and FAQ"
      className="border-t border-[#C5A059]/25 bg-[#03120d] py-16 sm:py-24 text-[#FDFBF7]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#06231A]/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Quick Answer &amp; Catalogue Facts
            </span>
            <span className="text-[11px] text-white/55">Updated: {new Date().toISOString().slice(0, 10)}</span>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-white/90">
            <strong>TL;DR:</strong> Crown Perfume &amp; Attar lists {perfumes.length} 50ml spray perfumes and {attars.length} attar products. Displayed prices are indicative. The owner confirms current availability, final price, delivery options and charges, and payment terms on WhatsApp. No payment is collected on this website.
          </p>

          <p className="mt-4 border-t border-[#C5A059]/20 pt-4 text-xs sm:text-sm text-[#F5DE96]/90">
            {entitySentence}
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37] mb-4">
            What Is Listed in the Current Catalogue?
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[#C5A059]/30">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#06231A] text-[#D4AF37] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="px-4 py-3">Collection</th>
                  <th className="px-4 py-3">Displayed Price</th>
                  <th className="px-4 py-3">Format</th>
                  <th className="px-4 py-3">Catalogue Picks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C5A059]/15 bg-black/40 text-white/85">
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td className="px-4 py-3 font-semibold text-white">{row.label}</td>
                    <td className="px-4 py-3 text-[#D4AF37] font-semibold">{row.price}</td>
                    <td className="px-4 py-3">{row.format}</td>
                    <td className="px-4 py-3">{row.picks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11px] text-white/55">
            Catalogue prices are indicative and may change. Confirm availability and final details on WhatsApp.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37] mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-xl border border-[#C5A059]/25 bg-black/40 p-4 sm:p-5"
              >
                <summary className="cursor-pointer font-serif text-base sm:text-lg font-semibold text-white">
                  {item.q}
                </summary>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/75">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#06231A] to-black p-6">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-white/80">
            <MessageCircle className="h-5 w-5 text-[#D4AF37] shrink-0" />
            <span>Product, price and delivery details are confirmed directly on WhatsApp.</span>
          </div>
          <a
            href="https://wa.me/919825140115?text=Hello%20Crown%20Perfume%20%26%20Attar%2C%20I%20would%20like%20to%20enquire%20about%20your%20fragrances."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#22c55e] transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Enquire on WhatsApp — 9825140115</span>
          </a>
        </div>
      </div>
    </section>
  );
}
