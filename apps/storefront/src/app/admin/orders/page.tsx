'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ArrowLeft,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Package,
  Eye,
  Bot
} from 'lucide-react';

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  city: string;
  totalINR: number;
  status: 'CONFIRMED' | 'PAID' | 'DISPATCHED' | 'DELIVERED';
  paymentMethod: 'ONLINE_GATEWAY' | 'WHATSAPP_ASSISTED';
  date: string;
}

export default function AdminOrdersPage() {
  // No fabricated customer records. Real enquiries/orders will be loaded from
  // the authenticated backend after the persistent data model is implemented.
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<
    { id: string; agent: string; action: string; reason: string; status: string }[]
  >([]);

  const updateOrderStatus = (orderNumber: string, newStatus: AdminOrder['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, status: newStatus } : o))
    );
  };

  const handleApproval = (id: string, decision: 'APPROVED' | 'REJECTED') => {
    // Approval mutations must be implemented as authenticated, audited API calls.
    // Until then, this UI is unreachable through the fail-closed admin layout.
    void id;
    void decision;
  };

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-gold)]/20 pb-6 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg font-bold text-[var(--color-gold)]">👑</span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ivory)]">
                Crown Owner Operations Console
              </h1>
            </div>
            <p className="text-xs text-[var(--color-ivory)]/70 mt-1">
              Enquiries, dispatch and owner approvals
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/admin/analytics"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)]/15 px-4 py-2 text-xs font-semibold text-[var(--color-gold)]"
            >
              <Bot className="h-4 w-4" />
              <span>FAMONA AI Analytics</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Storefront</span>
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/30 bg-black/20 p-8 text-center">
          <Package className="mx-auto mb-3 h-8 w-8 text-[var(--color-gold)]" />
          <h2 className="font-serif text-xl font-bold text-[var(--color-gold)]">No live records connected</h2>
          <p className="mt-2 text-sm text-[var(--color-ivory)]/70">
            This screen previously contained illustrative records and browser-only actions.
            No real orders or approvals are currently connected to this dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
