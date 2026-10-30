'use client';

import React, { useState } from 'react';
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
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'agent',
      text: 'Salam Alaykum! I am Crown Concierge, your personal guide to pure Arabian fragrances. How may I assist your olfactory journey today?',
      specialist: 'Concierge Specialist',
    },
  ]);

  const quickPrompts = [
    'Recommend a royal aged Cambodi oud',
    'Find a pristine white silk musk for serenity',
    'Which blend is best for Friday sanctuary prayer?',
    'What is the longevity of Mukhallat Madina?',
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

      if (lower.includes('oud') || lower.includes('cambodi') || lower.includes('maliki')) {
        reply = {
          sender: 'agent',
          specialist: 'Concierge Specialist',
          text: 'For the ultimate royal oud experience, I recommend *Dehn Al Oudh Al-Maliki* (دهن العود الملكي). Distilled from ancient 25-year aged Cambodi agarwood, it delivers 24-hour balsamic warmth with wild honey and smokey oak notes.',
          recommendationSlug: 'dehn-al-oudh-al-maliki',
        };
      } else if (lower.includes('musk') || lower.includes('tahara') || lower.includes('serenity')) {
        reply = {
          sender: 'agent',
          specialist: 'Concierge Specialist',
          text: '*Musk Tahara Al-Safwa* (مسك الطهارة الصفوة) is our signature celestial white silk musk. Formulated with white lotus bloom and Florentine orris, it is loved for post-ablution rituals and tranquil 18-hour longevity.',
          recommendationSlug: 'musk-tahara-al-safwa',
        };
      } else if (lower.includes('rose') || lower.includes('taif') || lower.includes('ward')) {
        reply = {
          sender: 'agent',
          specialist: 'Concierge Specialist',
          text: '*Ward Taifi Royal* (ورد طائفي ملكي) is distilled from pre-dawn mountain rose petals in Taif. Over 40,000 hand-picked petals produce a single tola of this rare, tea-infused golden nectar.',
          recommendationSlug: 'ward-taifi-royal',
        };
      } else if (lower.includes('friday') || lower.includes('prayer') || lower.includes('bakhoor') || lower.includes('incense')) {
        reply = {
          sender: 'agent',
          specialist: 'Concierge Specialist',
          text: 'For Friday prayers and sanctuary elevation, *Bakhoor Al-Rawdah* (بخور الروضة) and *Mukhallat Madina* (مخلط المدينة) are our revered choices. Their incense smoke envelopes spaces with profound spiritual calm.',
          recommendationSlug: 'bakhoor-al-rawdah',
        };
      } else if (lower.includes('refund') || lower.includes('discount') || lower.includes('price')) {
        reply = {
          sender: 'agent',
          specialist: 'Security Auditor & Governance Gate',
          text: 'Guardrail Policy: As Crown Agent v1, I am strictly prohibited from autonomously modifying prices or issuing refunds. Your request has been queued for our boutique manager with Human-in-the-Loop review. You may also connect via official WhatsApp desk.',
        };
      } else {
        reply = {
          sender: 'agent',
          specialist: 'Concierge Specialist',
          text: 'Crown fragrances are handcrafted in small batches using traditional Madina alembics without alcohol. Would you like to explore our Pure Dehn Al Oudh, Floral Attars, or Sacred Sanctuary Incense?',
        };
      }

      setMessages((prev) => [...prev, reply]);
    }, 600);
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
