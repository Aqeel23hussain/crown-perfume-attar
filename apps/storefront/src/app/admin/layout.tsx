import React from 'react';
import Link from 'next/link';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const isAdminEnabled = Boolean(process.env.ADMIN_AUTH_SECRET);

  if (!isAdminEnabled) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-[var(--color-emerald)] text-[var(--color-ivory)]">
        <div className="max-w-md w-full rounded-xl border border-[var(--color-gold)]/30 bg-black/40 p-8 text-center backdrop-blur-md">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[var(--color-gold)] mb-2">
            Owner Access Restricted
          </h1>
          <p className="text-xs text-[var(--color-ivory)]/75 leading-relaxed mb-6">
            The owner dashboard is disabled because <code className="text-[var(--color-gold)]">ADMIN_AUTH_SECRET</code> is not configured in this environment.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] hover:opacity-90 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Storefront</span>
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
