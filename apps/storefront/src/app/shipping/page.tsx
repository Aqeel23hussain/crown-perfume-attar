import type { Metadata } from 'next';
import Link from 'next/link';
import { SHIPPING_POLICY_CONFIG, SELLER_DISCLOSURES } from '../../data/policies';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy | Crown Perfume & Attar',
  description:
    'Shipping charges, dispatch and delivery disclosures for Crown Perfume & Attar WhatsApp enquiries.',
};

export default function ShippingPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 text-[var(--text-primary)]">
      <Link href="/" className="text-xs font-bold uppercase tracking-wider text-[var(--color-gold)] hover:underline">
        ← Back to Storefront
      </Link>

      <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-extrabold text-[var(--color-gold)]">
        Shipping &amp; Delivery Policy
      </h1>

      <div className="mt-4 rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-emerald)] p-4 text-sm font-semibold">
        {SHIPPING_POLICY_CONFIG.notice}
      </div>

      <section className="mt-8 space-y-3 text-sm leading-relaxed">
        <h2 className="font-serif text-xl font-bold text-[var(--color-gold)]">Key Disclosures</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Shipping availability is confirmed by the owner before acceptance.</li>
          <li>Delivery charges depend on destination, package weight, and actual courier quotation.</li>
          <li>Delivery estimates are provided before the owner accepts the order.</li>
          <li>Dispatch time and delivery transit time are distinguished separately.</li>
          <li>Courier delays, service limitations, and failed-delivery procedures are disclosed on WhatsApp.</li>
          <li>Customers receive the final price breakdown before confirming any purchase.</li>
          <li>No hidden shipping or handling charges are added.</li>
        </ol>
      </section>

      <section className="mt-8 rounded-xl border border-[var(--color-gold)]/25 p-5 text-sm">
        <h2 className="font-serif text-xl font-bold text-[var(--color-gold)] mb-3">
          Shipping Configuration Summary
        </h2>
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Calculation Method</dt>
            <dd>{SHIPPING_POLICY_CONFIG.calculationMethod}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Supported Regions</dt>
            <dd>{SHIPPING_POLICY_CONFIG.supportedRegions}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Courier Partner</dt>
            <dd>{SHIPPING_POLICY_CONFIG.courierInfo}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Shipping Charges</dt>
            <dd>{SHIPPING_POLICY_CONFIG.shippingCharges}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Dispatch Estimate</dt>
            <dd>{SHIPPING_POLICY_CONFIG.dispatchEstimate}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Delivery Estimate</dt>
            <dd>{SHIPPING_POLICY_CONFIG.deliveryEstimate}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Return Shipping</dt>
            <dd>{SHIPPING_POLICY_CONFIG.returnShippingResponsibility}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase font-bold text-[var(--color-gold)]">Free Shipping Eligibility</dt>
            <dd>{SHIPPING_POLICY_CONFIG.freeShippingEligibility ?? 'Not configured — confirmed on WhatsApp if applicable.'}</dd>
          </div>
        </dl>
      </section>

      <p className="mt-8 text-xs text-[var(--color-ivory)]/75">
        {SELLER_DISCLOSURES.draftNotice}
      </p>
    </main>
  );
}
