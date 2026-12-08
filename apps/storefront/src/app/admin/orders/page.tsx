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
  const [orders, setOrders] = useState<AdminOrder[]>([
    {
      id: 'ord_1',
      orderNumber: 'CRN-2026-001',
      customerName: 'Sufiyan Sheikh',
      customerPhone: '9825140115',
      city: 'Ahmedabad',
      totalINR: 786,
      status: 'CONFIRMED',
      paymentMethod: 'WHATSAPP_ASSISTED',
      date: 'Today, 10:30 AM',
    },
    {
      id: 'ord_2',
      orderNumber: 'CRN-2026-002',
      customerName: 'Zubair Patel',
      customerPhone: '9998237861',
      city: 'Surat',
      totalINR: 1350,
      status: 'PAID',
      paymentMethod: 'ONLINE_GATEWAY',
      date: 'Today, 11:15 AM',
    },
    {
      id: 'ord_3',
      orderNumber: 'CRN-2026-003',
      customerName: 'Zayd Ibn Harith',
      customerPhone: '9845012345',
      city: 'Mumbai',
      totalINR: 3499,
      status: 'DISPATCHED',
      paymentMethod: 'ONLINE_GATEWAY',
      date: 'Yesterday, 04:45 PM',
    },
  ]);

  const [pendingApprovals, setPendingApprovals] = useState([
    {
      id: 'appr_01',
      agent: 'Growth & Campaign Specialist',
      action: 'Apply Seasonal 15% Promotion on Bakhoor Al-Rawdah',
      reason: 'Surplus inventory detected in sanctuary incense category',
      status: 'PENDING_APPROVAL',
    },
  ]);

  const updateOrderStatus = (orderNumber: string, newStatus: AdminOrder['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, status: newStatus } : o))
    );
  };

  const handleApproval = (id: string, decision: 'APPROVED' | 'REJECTED') => {
    setPendingApprovals((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-gold)]/20 pb-6 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg font-bold text-[var(--color-gold)]">👑</span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ivory)]">
                Crown Atelier Operations Console
              </h1>
            </div>
            <p className="text-xs text-[var(--color-ivory)]/70 mt-1">
              Order Fulfillment, Pan-India Dispatch & Crown Agent v1 Governance
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/admin/analytics"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)]/15 px-4 py-2 text-xs font-semibold text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black transition-all"
            >
              <Bot className="h-4 w-4" />
              <span>FAMONA AI Analytics</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)] hover:bg-[var(--color-gold)]/10"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Storefront</span>
            </Link>
          </div>
        </div>

        {/* Crown Agent v1 Human-in-the-Loop Approval Queue */}
        {pendingApprovals.length > 0 && (
          <div className="mb-10 rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Bot className="h-5 w-5 text-[var(--color-gold)]" />
              <h3 className="font-serif text-base font-bold text-[var(--color-gold)]">
                Crown Agent v1 — Human-in-the-Loop Approval Gate (HC-05)
              </h3>
            </div>
            <p className="text-xs text-[var(--color-ivory)]/80 mb-4">
              Autonomous mutations affecting pricing, inventory, or promotions require explicit human authorization.
            </p>

            <div className="space-y-3">
              {pendingApprovals.map((appr) => (
                <div
                  key={appr.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[var(--color-gold)]/20 bg-[var(--color-emerald)] p-4"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-gold)]">
                      {appr.agent}
                    </span>
                    <h4 className="text-xs font-bold text-[var(--color-ivory)] mt-0.5">
                      {appr.action}
                    </h4>
                    <p className="text-[11px] text-[var(--color-ivory)]/60 mt-0.5">
                      {appr.reason}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApproval(appr.id, 'APPROVED')}
                      className="rounded border border-[#25D366] bg-[#25D366] px-3.5 py-1.5 text-xs font-bold text-[var(--color-emerald)] hover:opacity-90"
                    >
                      Authorize
                    </button>
                    <button
                      onClick={() => handleApproval(appr.id, 'REJECTED')}
                      className="rounded border border-red-500/40 px-3.5 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-500/10"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Orders Table */}
        <div className="overflow-hidden rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)] shadow-2xl">
          <div className="border-b border-[var(--color-gold)]/20 px-6 py-4">
            <h3 className="font-serif text-lg font-bold text-[var(--color-gold)]">
              Registered Orders ({orders.length})
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--color-gold)]/15 bg-[var(--color-gold)]/5 text-[var(--color-gold)] uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-3">Order ID</th>
                  <th className="px-6 py-3">Recipient</th>
                  <th className="px-6 py-3">Destination</th>
                  <th className="px-6 py-3">Total</th>
                  <th className="px-6 py-3">Method</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-gold)]/10 text-[var(--color-ivory)]/85">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-[var(--color-gold)]/5 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-[var(--color-gold)]">
                      {order.orderNumber}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-[var(--color-ivory)]">{order.customerName}</p>
                      <p className="text-[10px] text-[var(--color-ivory)]/60">{order.customerPhone}</p>
                    </td>
                    <td className="px-6 py-4">{order.city}</td>
                    <td className="px-6 py-4 font-serif font-bold text-[var(--color-gold)]">
                      ₹{order.totalINR.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded bg-[var(--color-gold)]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--color-gold)]">
                        {order.paymentMethod === 'WHATSAPP_ASSISTED' ? 'WhatsApp' : 'Online Gateway'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          order.status === 'DELIVERED'
                            ? 'bg-[#25D366]/20 text-[#25D366]'
                            : order.status === 'DISPATCHED'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-[var(--color-gold)]/20 text-[var(--color-gold)]'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Link
                        href={`/orders/${order.orderNumber}`}
                        className="rounded border border-[var(--color-gold)]/30 px-2.5 py-1 text-[10px] text-[var(--color-ivory)] hover:border-[var(--color-gold)]"
                      >
                        Track
                      </Link>
                      {order.status === 'CONFIRMED' && (
                        <button
                          onClick={() => updateOrderStatus(order.orderNumber, 'DISPATCHED')}
                          className="rounded border border-[var(--color-gold)] bg-[var(--color-gold)]/20 px-2.5 py-1 text-[10px] font-bold text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)]"
                        >
                          Dispatch
                        </button>
                      )}
                      {order.status === 'DISPATCHED' && (
                        <button
                          onClick={() => updateOrderStatus(order.orderNumber, 'DELIVERED')}
                          className="rounded border border-[#25D366] bg-[#25D366]/20 px-2.5 py-1 text-[10px] font-bold text-[#25D366] hover:bg-[#25D366] hover:text-[var(--color-emerald)]"
                        >
                          Delivered
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
