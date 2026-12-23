import Link from 'next/link';
import { ArrowLeft, Package } from 'lucide-react';

export default function AdminOrdersPage() {
  return (
    <main className="min-h-screen bg-[var(--color-emerald)] px-4 py-16 text-[var(--color-ivory)]">
      <div className="mx-auto max-w-2xl rounded-xl border border-[var(--color-gold)]/30 bg-black/20 p-8 text-center">
        <Package className="mx-auto mb-3 h-8 w-8 text-[var(--color-gold)]" />
        <h1 className="font-serif text-2xl font-bold text-[var(--color-gold)]">No live records connected</h1>
        <p className="mt-3 text-sm text-[var(--color-ivory)]/70">
          This dashboard previously contained illustrative customer records and browser-only actions.
          No real orders or approvals are connected. Live records will be shown only after the
          authenticated backend and persistent data layer are implemented.
        </p>
        <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)] px-5 py-2 text-xs font-semibold text-[var(--color-gold)]">
          <ArrowLeft className="h-4 w-4" /> Return to storefront
        </Link>
      </div>
    </main>
  );
}
