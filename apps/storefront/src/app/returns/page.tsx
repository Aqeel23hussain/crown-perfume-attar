import type { Metadata } from 'next';
import Link from 'next/link';
import { RETURNS_POLICY_CONFIG, SELLER_DISCLOSURES } from '../../data/policies';

export const metadata: Metadata = {
  title: 'Returns, Refunds & Damage Policy | Crown Perfume & Attar',
  description:
    'Complaint checklist, damaged-bottle evidence workflow, and refund/replacement eligibility for Crown Perfume & Attar.',
};

export default function ReturnsPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)]">
      <Link href="/" className="text-xs font-bold uppercase tracking-wider text-[var(--color-gold)] hover:underline">
        ← Back to Storefront
      </Link>

      <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">
        Returns, Refunds &amp; Replacement Policy
      </h1>

      <section className="mt-8 space-y-3 text-sm leading-relaxed">
        <h2 className="font-serif text-xl font-bold text-[var(--color-gold)]">
          Damaged or Broken Products — Recommended Steps
        </h2>
        <ol className="list-decimal space-y-2 pl-5">
          {RETURNS_POLICY_CONFIG.unboxingSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="rounded-xl border border-[var(--color-gold)]/35 bg-[var(--color-emerald)] p-4 text-sm font-medium">
          {RETURNS_POLICY_CONFIG.alternativeEvidenceNote}
        </p>
      </section>

      <section className="mt-8 text-sm leading-relaxed">
        <h2 className="font-serif text-xl font-bold text-[var(--color-gold)] mb-3">
          Information to Include in a Complaint
        </h2>
        <ul className="list-disc space-y-1.5 pl-5">
          {RETURNS_POLICY_CONFIG.evidenceRequested.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8 text-sm leading-relaxed">
        <h2 className="font-serif text-xl font-bold text-[var(--color-gold)] mb-3">
          Eligibility by Issue Category
        </h2>
        <div className="space-y-3">
          {RETURNS_POLICY_CONFIG.eligibilityCategories.map((entry) => (
            <div key={entry.category} className="rounded-xl border border-[var(--color-gold)]/25 p-4">
              <h3 className="font-bold text-[var(--color-gold)]">{entry.category}</h3>
              <p className="mt-1">{entry.handling}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 text-sm leading-relaxed">
        <h2 className="font-serif text-xl font-bold text-[var(--color-gold)] mb-3">
          Refund Processing &amp; Escalation
        </h2>
        <ul className="list-disc space-y-1.5 pl-5">
          {RETURNS_POLICY_CONFIG.refundRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
          <li>Complaint acknowledgement target: within {RETURNS_POLICY_CONFIG.acknowledgementTargetHours} hours with a reference ID.</li>
          <li>Complaint resolution target: {RETURNS_POLICY_CONFIG.resolutionTargetText}</li>
        </ul>
      </section>

      <div className="mt-8">
        <a
          href={`${SELLER_DISCLOSURES.whatsappUrl}?text=${encodeURIComponent(
            'Hello Crown Perfume & Attar, I would like to report a product issue / complaint.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full border border-[#1da851] bg-[#25D366] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#041812]"
        >
          Submit Complaint on WhatsApp ({SELLER_DISCLOSURES.customerCarePhone})
        </a>
      </div>

      <p className="mt-8 text-xs text-[var(--color-ivory)]/75">
        {SELLER_DISCLOSURES.draftNotice}
      </p>
    </main>
  );
}
