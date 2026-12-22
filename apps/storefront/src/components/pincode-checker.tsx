'use client';

import React, { useState } from 'react';
import { Truck, CheckCircle2, AlertCircle } from 'lucide-react';
import { validateIndianPincode } from '@crown/commerce-domain';

export function PincodeChecker() {
  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'serviceable' | 'invalid'>('idle');
  const [cityResult, setCityResult] = useState<string | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateIndianPincode(pincode)) {
      setStatus('invalid');
      setCityResult(null);
      return;
    }

    setStatus('checking');
    setTimeout(() => {
      // PAN-India serviceability simulation
      setStatus('serviceable');
      const firstDigit = pincode[0] || '1';
      const regionMap: Record<string, string> = {
        '1': 'Delhi NCR & Northern Sanctuaries (1-2 Days Express)',
        '2': 'Uttar Pradesh & Uttarakhand (2-3 Days Express)',
        '3': 'Rajasthan & Gujarat (2-3 Days Express)',
        '4': 'Maharashtra & Goa (2-3 Days Express)',
        '5': 'Karnataka & Andhra Pradesh (2-4 Days Express)',
        '6': 'Tamil Nadu & Kerala (2-4 Days Express)',
        '7': 'West Bengal & Eastern Regions (3-4 Days Express)',
        '8': 'Bihar & Jharkhand (3-4 Days Express)',
        '9': 'Army Post & Western Hubs (3-5 Days Express)',
      };
      setCityResult(regionMap[firstDigit] ?? 'Pan-India Courier Dispatch (confirm timing on WhatsApp)');
    }, 300);
  };

  return (
    <div className="rounded border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/5 p-3.5">
      <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-[var(--color-gold)]">
        <Truck className="h-4 w-4" />
        <span>Check Pan-India Delivery Serviceability</span>
      </div>

      <form onSubmit={handleCheck} className="flex gap-2">
        <input
          type="text"
          maxLength={6}
          placeholder="Enter 6-digit Indian PIN code"
          value={pincode}
          onChange={(e) => {
            setPincode(e.target.value);
            setStatus('idle');
          }}
          className="flex-1 rounded border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/70 px-3 py-1.5 text-xs text-[var(--color-ivory)] placeholder-[var(--color-ivory)]/40 focus:border-[var(--color-gold)] focus:outline-none"
        />
        <button
          type="submit"
          className="rounded border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)] transition-colors"
        >
          Check
        </button>
      </form>

      {status === 'serviceable' && cityResult && (
        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#25D366]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            <strong>Serviceable:</strong> {cityResult}. Free delivery on enquiries above ₹1,999 (confirmed via WhatsApp).
          </span>
        </div>
      )}

      {status === 'invalid' && (
        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Please enter a valid 6-digit Indian postal code (e.g. 560001, 110001).</span>
        </div>
      )}
    </div>
  );
}
