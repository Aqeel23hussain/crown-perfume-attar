'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, MessageCircle, ShieldAlert } from 'lucide-react';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

interface Message {
  sender: 'user' | 'agent';
  text: string;
  specialist?: string;
  recommendationSlug?: string;
}

export function ConciergeWidget() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setIsOpen(true);
    window.addEventListener('crown:open-concierge', onOpen);
    return () => window.removeEventListener('crown:open-concierge', onOpen);
  }, []);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'agent',
      text: 'Salam Alaykum! I am Crown Concierge, your personal guide to pure Arabian fragrances. How may I assist your olfactory journey today?',
      specialist: 'Concierge Specialist',
    },
  ]);

  const quickPrompts = [
    'Recommend the Auspicious Combo Offer (₹786)',
    'Best spiritual attar for prayers (Hajre Aswad / Kiswah)',
    'High projection aquatic perfume (Hawas Al-Bahr / Aqua Azzurra)',
    'Pure concentrated sweet oud attar (Ameer Al Oud)',
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: Message = { sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Rule-based Guarded Agent Specialist Dispatcher
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply: Message;

      if (lower.includes('combo') || lower.includes('786') || lower.includes('offer')) {
        reply = {
          sender: 'agent',
          specialist: 'Concierge Specialist',
          text: 'Our signature special is the *Arabic Combo: 3 Attar 10ml for just ₹786* (featuring Ameer Al Oud, Zohrana, Shaya, and more). We also offer the *Saudi Combo (3 × 5ml @ ₹550)* and *Crown Mini (any 3 × 10ml perfumes @ ₹399)*. Fancy bottle presentation is ₹50 extra.',
          recommendationSlug: 'premium-attar-combo-3-attar-10ml',
        };
      } else if (lower.includes('spiritual') || lower.includes('kaaba') || lower.includes('prayer') || lower.includes('keswa') || lower.includes('kiswah') || lower.includes('aswad')) {
        reply = {
          sender: 'agent',
          specialist: 'Spiritual Fragrance Specialist',
          text: 'For sacred ceremonies and prayers, we recommend *Hajre Aswad* (₹300) and *Kiswah* (₹300 - Taif rose, aged Dehn Al Oud & black musk).',
          recommendationSlug: 'hajre-aswad-attar-10ml',
        };
      } else if (lower.includes('hawas') || lower.includes('summer') || lower.includes('fresh') || lower.includes('ultra') || lower.includes('aqua') || lower.includes('legend') || lower.includes('cr')) {
        reply = {
          sender: 'agent',
          specialist: 'Haute Parfumerie Specialist',
          text: 'For fresh projection and all-day compliments: *Hawas Al-Bahr* (₹700 - oceanic plum & ambergris), *Ultra Seduction* (₹650 - magnetic dark vanilla & spicy woods), and *Crown Legend No. 7* (₹500 - sporty cedar & bergamot).',
          recommendationSlug: 'hawas-al-bahr-perfume-50ml',
        };
      } else if (lower.includes('oud') || lower.includes('ameer') || lower.includes('white oud') || lower.includes('purple')) {
        reply = {
          sender: 'agent',
          specialist: 'Arabian Attar Specialist',
          text: '*Ameer Al Oudh* (₹300) is our most beloved caramel wood & amber attar. If you prefer a creamy clean scent, try *Al-Oudh Al-Abyad* (White Oud, ₹350), or *Al-Oudh Al-Banafsaj* (Purple Oud, ₹300) for spiced plum richness.',
          recommendationSlug: 'ameer-al-oud-attar-10ml',
        };
      } else if (lower.includes('imperial') || lower.includes('crown special') || lower.includes('signature')) {
        reply = {
          sender: 'agent',
          specialist: 'House Masterpiece Specialist',
          text: '*Crown Imperial 786* (₹786) is our ultimate house creation. Formulated with Kashmiri saffron, Taif rose petals, and aged Cambodian agarwood with luxury in every spray.',
          recommendationSlug: 'crown-imperial-786-perfume-50ml',
        };
      } else if (lower.includes('refund') || lower.includes('discount') || lower.includes('price')) {
        reply = {
          sender: 'agent',
          specialist: 'Security Auditor & Governance Gate',
          text: 'Guardrail Policy: As Crown Agent v1, I am strictly prohibited from autonomously modifying prices or issuing refunds. All prices are fixed to the official menu card (from ₹300 to ₹800). For order assistance, connect directly to our WhatsApp desk at 9825140115.',
        };
      } else {
        reply = {
          sender: 'agent',
          specialist: 'Concierge Specialist',
          text: 'Salam Alaykum! Welcome to Crown Perfume & Attar. We offer 13 spray perfumes (50ml), 11 pure attars (10ml), Crown Mini (3 × 10ml @ ₹399), Saudi Combo (₹550), and Arabic Combo (₹786). Fancy bottle is ₹50 extra. How can I guide your selection today?',
        };
      }

      setMessages((prev) => [...prev, reply]);
    }, 500);
  };

  return (
    <>
      {/* Floating Action Pill */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-emerald)] to-[#041812] px-4 py-3 text-xs font-bold text-[var(--color-gold)] shadow-[0_0_25px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
          aria-label="Open 24/7 Concierge"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-gold)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-gold)]"></span>
          </span>
          <Sparkles className="h-4 w-4" />
          <span>Crown Concierge 24/7</span>
        </button>
      )}

      {/* Concierge Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm rounded-2xl border border-[var(--color-gold)]/40 bg-[var(--color-emerald)] text-[var(--color-ivory)] shadow-2xl backdrop-blur-md overflow-hidden flex flex-col h-[520px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-gold)]/20 bg-[var(--color-emerald)]/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-[var(--color-gold)]">
                  Crown Concierge v1
                </h4>
                <p className="text-[10px] text-[var(--color-ivory)]/70">
                  Guarded AI Fragrance Specialist
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 text-[var(--color-ivory)]/60 hover:text-[var(--color-gold)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                {msg.specialist && (
                  <span className="text-[9px] font-semibold text-[var(--color-gold)]/80 uppercase tracking-wider mb-0.5">
                    {msg.specialist}
                  </span>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[var(--color-gold)] text-[var(--color-emerald)] font-medium rounded-br-none'
                      : 'border border-[var(--color-gold)]/25 bg-[var(--color-gold)]/10 text-[var(--color-ivory)] rounded-bl-none'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.recommendationSlug && (
                    <a
                      href={`/products/${msg.recommendationSlug}`}
                      className="mt-2 inline-flex items-center gap-1 rounded border border-[var(--color-gold)] bg-[var(--color-gold)]/20 px-2.5 py-1 text-[11px] font-bold text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-emerald)] transition-all"
                    >
                      <span>View Fragrance & Formats</span>
                      <span>→</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="border-t border-[var(--color-gold)]/10 bg-[var(--color-emerald)]/70 p-2 overflow-x-auto flex gap-1.5 no-scrollbar">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                className="shrink-0 rounded-full border border-[var(--color-gold)]/25 bg-[var(--color-gold)]/5 px-2.5 py-1 text-[10px] text-[var(--color-gold)] hover:bg-[var(--color-gold)]/15 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="border-t border-[var(--color-gold)]/20 p-3 bg-[var(--color-emerald)]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about notes, oudh, rituals..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 px-4 py-2 text-xs text-[var(--color-ivory)] placeholder-[var(--color-ivory)]/40 focus:border-[var(--color-gold)] focus:outline-none"
              />
              <button
                type="submit"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-emerald)] hover:bg-[var(--color-gold)]/90 transition-all"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
