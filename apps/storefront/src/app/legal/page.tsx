import type { Metadata } from 'next';
import Link from 'next/link';
import { SELLER_DISCLOSURES } from '../../data/policies';

export const metadata: Metadata = {
  title: 'Legal, Privacy, Terms & Grievance Redressal | Crown Perfume & Attar',
  description:
    'Terms & Conditions, Privacy Policy, seller disclosures, grievance redressal, and product disclaimers for Crown Perfume & Attar.',
};

export default function LegalPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)] space-y-10">
      <div>
        <Link href="/" className="text-xs font-bold uppercase tracking-wider text-[var(--color-gold)] hover:underline">
          ← Back to Storefront
        </Link>
        <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">
          Legal Information &amp; Compliance
        </h1>
        <p className="mt-3 rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-emerald)] p-4 text-xs font-semibold">
          {SELLER_DISCLOSURES.draftNotice}
        </p>
      </div>

      <section id="terms" className="text-sm leading-relaxed space-y-2">
        <h2 className="font-serif text-2xl font-bold text-[var(--color-gold)]">Terms &amp; Conditions</h2>
        <p>
          This website is a product catalogue and enquiry platform. Selecting items in the Enquiry Bag does not place an order, reserve stock, or process payment. Availability, final price, shipping charges, payment method, and delivery terms are confirmed directly by Crown on WhatsApp.
        </p>
      </section>

      <section id="privacy" className="text-sm leading-relaxed space-y-2">
        <h2 className="font-serif text-2xl font-bold text-[var(--color-gold)]">Privacy Policy</h2>
        <p>
          The static storefront stores your Enquiry Bag and theme preference locally in your browser. It does not collect payment details, run third-party advertising trackers, or send personal information to external LLM services. When you tap WhatsApp, you manually choose to send your message to Crown.
        </p>
      </section>

      <section id="grievance" className="text-sm leading-relaxed space-y-2">
        <h2 className="font-serif text-2xl font-bold text-[var(--color-gold)]">
          Seller Disclosures &amp; Grievance Redressal
        </h2>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-xl border border-[var(--color-gold)]/25 p-5">
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Legal Seller Name</dt>
            <dd>{SELLER_DISCLOSURES.legalSellerName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Business Address</dt>
            <dd>{SELLER_DISCLOSURES.businessAddress}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Customer Care Contact</dt>
            <dd>{SELLER_DISCLOSURES.customerCarePhone}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Customer Care Email</dt>
            <dd>{SELLER_DISCLOSURES.customerCareEmail}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Grievance Officer</dt>
            <dd>{SELLER_DISCLOSURES.grievanceOfficerName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Grievance Contact</dt>
            <dd>{SELLER_DISCLOSURES.grievanceOfficerContact}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Tax / Registration Status</dt>
            <dd>{SELLER_DISCLOSURES.gstinStatus}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Complaint SLA</dt>
            <dd>Acknowledge within 48 hours; target resolution within 1 month.</dd>
          </div>
        </dl>
      </section>

      <section id="disclaimers" className="text-sm leading-relaxed space-y-2">
        <h2 className="font-serif text-2xl font-bold text-[var(--color-gold)]">Product &amp; Compliance Disclaimers</h2>
        <p>
          Mandatory packaged-commodity and cosmetic disclosures (manufacturer address, importer, country of origin, batch/lot number, manufacturing/expiry date, net quantity, MRP inclusive of taxes, cosmetic licence, and full ingredient declarations) must be verified by the owner on the physical product label prior to sale.
        </p>
      </section>
    </main>
  );
}
