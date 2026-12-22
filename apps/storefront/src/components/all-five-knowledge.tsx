import React from 'react';
import { MessageCircle, ShieldCheck } from 'lucide-react';

const ENTITY_SENTENCE =
  'Crown Perfume & Attar is an artisanal fragrance house in Ahmedabad, Gujarat, known for 100% original alcohol-free attars (₹300–₹550) and 50ml extrait spray perfumes (₹500–₹800) sold via personal WhatsApp consultation.';

const FAQS = [
  {
    q: 'What is the price of perfumes and attars at Crown Perfume & Attar?',
    a: 'Crown Perfume & Attar 50ml spray perfumes range from ₹500 to ₹800, including Legend 7 (₹500), CA 5 (₹550), Ultimate (₹650), Hawas 9 (₹700), and Crown Imperial (₹786). Pure alcohol-free attars range from ₹300 to ₹550. Enquire on WhatsApp (9825140115) to confirm availability.',
  },
  {
    q: 'What is included in the ₹786 Arabic Combo Offer?',
    a: 'The ₹786 Arabic Combo includes any three 10ml concentrated alcohol-free attars of your choice. Popular picks include Ameer Al Oud, Zohrana, Shaya, Hajre Aswad, White Oud, and Kiswah. Message 9825140115 on WhatsApp to customize your trio.',
  },
  {
    q: 'Are Crown attars alcohol-free and suitable for daily prayers?',
    a: 'Yes. All Crown Perfume & Attar concentrated attar oils—including Hajre Aswad, Kiswah, Rawdha, Chishtya Bland, and Mukhalat—are 100% alcohol-free and skin-friendly, making them suitable for daily wear and prayer.',
  },
  {
    q: 'How do I place an order with Crown Perfume & Attar?',
    a: 'Add your chosen fragrances to the Enquiry Bag on our website and tap "Enquire via WhatsApp". Your selection opens in WhatsApp (+91 9825140115) where our team confirms availability, final pricing, payment options, and Pan-India dispatch.',
  },
  {
    q: 'Do you deliver across India from Ahmedabad, Gujarat?',
    a: 'Yes. Crown Perfume & Attar dispatches Pan-India from Ahmedabad, Gujarat with insured courier delivery. Enquiries above ₹1,999 qualify for free delivery, confirmed personally on WhatsApp before dispatch.',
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

  return (
    <section
      id="fragrance-guide"
      aria-label="Crown Perfume & Attar Quick Facts and FAQ"
      className="border-t border-[#C5A059]/25 bg-[#03120d] py-16 sm:py-24 text-[#FDFBF7]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* TL;DR Answer Box (AEO) + Verbatim Entity Sentence (AIO) */}
        <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#06231A]/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Quick Answer &amp; Shop Facts
            </span>
            <span className="text-[11px] text-white/55">Updated: 14 Dec 2026</span>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-white/90">
            <strong>TL;DR:</strong> Crown Perfume &amp; Attar offers 100% original 50ml spray perfumes (₹500–₹800) and concentrated alcohol-free attars (₹300–₹550). Fancy bottle presentation is ₹50 extra. Combos include Crown Mini (3 × 10ml perfumes @ ₹399), Saudi Combo (3 × 5ml attars @ ₹550), and Arabic Combo (3 × 10ml attars @ ₹786). Pan-India insured dispatch is available. Enquire on WhatsApp (9825140115) for availability and final pricing.
          </p>

          <p className="mt-4 border-t border-[#C5A059]/20 pt-4 text-xs sm:text-sm text-[#F5DE96]/90">
            {ENTITY_SENTENCE}
          </p>
        </div>

        {/* Comparison Facts Table (GEO + AEO) */}
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37] mb-4">
            What Are the Prices &amp; Collections at Crown Perfume &amp; Attar?
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[#C5A059]/30">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#06231A] text-[#D4AF37] uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="px-4 py-3">Collection</th>
                  <th className="px-4 py-3">Displayed Price</th>
                  <th className="px-4 py-3">Format</th>
                  <th className="px-4 py-3">Popular Picks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C5A059]/15 bg-black/40 text-white/85">
                <tr>
                  <td className="px-4 py-3 font-semibold text-white">50ml Spray Perfumes</td>
                  <td className="px-4 py-3 text-[#D4AF37] font-semibold">₹500 – ₹800</td>
                  <td className="px-4 py-3">50ml Eau de Parfum / EDT</td>
                  <td className="px-4 py-3">Legend 7, Floral, Hawas 9, SRK, Crown Imperial</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-white">Concentrated Attars</td>
                  <td className="px-4 py-3 text-[#D4AF37] font-semibold">₹300 – ₹550</td>
                  <td className="px-4 py-3">10ml / 12ml Alcohol-Free Oil</td>
                  <td className="px-4 py-3">Ameer Al Oud, Hajre Aswad, Kiswah, Mukhalat, Rawdha</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-white">Crown Mini Combo</td>
                  <td className="px-4 py-3 text-[#D4AF37] font-semibold">₹399</td>
                  <td className="px-4 py-3">Any 3 × 10ml Perfumes</td>
                  <td className="px-4 py-3">Choose any 3 travel spray perfumes</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-white">Arabic Combo</td>
                  <td className="px-4 py-3 text-[#D4AF37] font-semibold">₹786</td>
                  <td className="px-4 py-3">Any 3 × 10ml Attars</td>
                  <td className="px-4 py-3">Ameer Al Oud, Zohrana, Shaya</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-white">Saudi Combo</td>
                  <td className="px-4 py-3 text-[#D4AF37] font-semibold">₹550</td>
                  <td className="px-4 py-3">3 × 5ml Attars</td>
                  <td className="px-4 py-3">Rawdha, Hajre Aswad, Kiswah</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* SSR FAQ (AEO + GEO) */}
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37] mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                open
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

        {/* SXO Primary Action + Trust Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#06231A] to-black p-6">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-white/80">
            <ShieldCheck className="h-5 w-5 text-[#D4AF37] shrink-0" />
            <span>100% Original Formulations • Alcohol-Free Attars • Pan-India Insured Dispatch</span>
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
