'use client';

import React, { useState } from 'react';
import { MapPin, MessageCircle, AlertCircle } from 'lucide-react';
import { validateIndianPincode } from '@crown/commerce-domain';

export function PincodeChecker() {
  const [pincode, setPincode] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleCheck = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateIndianPincode(pincode)) {
      setInvalid(true);
      setWhatsappUrl(null);
      return;
    }

    setInvalid(false);
    const message =
      `Hello Crown Perfume & Attar, please confirm delivery availability, delivery charges and dispatch timeline for PIN code ${pincode}. Thank you.`;
    setWhatsappUrl(`https://wa.me/919825140115?text=${encodeURIComponent(message)}`);
  };

  return (
    <div className="rounded border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/5 p-3.5">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--color-gold)]">
        <MapPin className="h-4 w-4" />
        <span>Confirm Delivery Options</span>
      </div>

      <form onSubmit={handleCheck} className="flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          placeholder="Enter 6-digit PIN code"
          value={pincode}
          onChange={(event) => {
            setPincode(event.target.value.replace(/\D/g, '').slice(0, 6));
            setInvalid(false);
            setWhatsappUrl(null);
          }}
          aria-label="Delivery PIN code"
          className="min-w-0 flex-1 rounded border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/70 px-3 py-1.5 text-xs text-[var(--color-ivory)] placeholder-[var(--color-ivory)]/40 focus:border-[var(--color-gold)] focus:outline-none"
        />
        <button
          type="submit"
          className="rounded border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)] transition-colors hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)]"
        >
          Continue
        </button>
      </form>

      {invalid && (
        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Enter a valid 6-digit Indian PIN code.</span>
        </div>
      )}

      {whatsappUrl && (
        <div className="mt-2.5 space-y-2">
          <p className="text-xs leading-relaxed text-[var(--color-ivory)]/70">
            We do not simulate courier coverage. The owner will confirm serviceability, charges and timing for this PIN code.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366] bg-[#25D366]/15 px-3 py-2 text-xs font-semibold text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Confirm on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
