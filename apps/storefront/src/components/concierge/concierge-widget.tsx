'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, MessageCircle, ShieldAlert, Mic, MicOff } from 'lucide-react';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';
import { buildLedgerReply, type ConciergeLang } from '../../data/knowledge-ledger';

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
  const [lang, setLang] = useState<ConciergeLang>('en');
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'agent',
      text: 'Salam Alaykum! I am Crown Digital Fragrance Concierge. How can I help you pick a perfume or attar today?',
      specialist: 'Digital Fragrance Concierge',
    },
  ]);

  const startVoiceInput = () => {
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
      };
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      setVoiceNote('Voice not supported in this browser. Please type your question.');
      return;
    }
    const rec = new SR();
    rec.lang = lang === 'hi' ? 'hi-IN' : lang === 'gu' ? 'gu-IN' : 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    setVoiceNote('Microphone active — no audio is stored.');
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript ?? '';
      if (transcript) {
        setInput(transcript);
      }
    };
    rec.onerror = () => {
      setVoiceNote('Microphone permission denied or unavailable. Use text input.');
      setListening(false);
    };
    rec.onend = () => {
      setListening(false);
    };
    rec.start();
  };

  const quickPrompts = [
    'Recommend the Auspicious Combo Offer (₹786)',
    'Best spiritual attar for prayers (Hajre Aswad / Kiswah)',
    'High projection aquatic perfume (Hawas 9 / Fresh Water)',
    'Pure concentrated sweet oud attar (Ameer Al Oud)',
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: Message = { sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    setTimeout(() => {
      const result = buildLedgerReply(text, lang);
      const reply: Message = {
        sender: 'agent',
        specialist: result.specialist,
        text: result.text,
        recommendationSlug: result.recommendationSlug,
      };
      setMessages((prev) => [...prev, reply]);
    }, 180);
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
          <div className="border-t border-[var(--color-gold)]/20 p-3 bg-[var(--color-emerald)] space-y-2">
            <div className="flex items-center justify-between text-[10px]">
              <div className="flex gap-1" role="group" aria-label="Concierge language">
                {(['en', 'hi', 'gu'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`rounded px-2 py-0.5 font-bold uppercase ${
                      lang === code
                        ? 'bg-[var(--color-gold)] text-[var(--color-emerald)]'
                        : 'border border-[var(--color-gold)]/30 text-[var(--color-gold)]'
                    }`}
                  >
                    {code === 'en' ? 'EN' : code === 'hi' ? 'हिंदी' : 'ગુજ'}
                  </button>
                ))}
              </div>
              {voiceNote && (
                <span className="text-[var(--color-ivory)]/75 truncate max-w-[180px]" title={voiceNote}>
                  {voiceNote}
                </span>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about perfumes, shipping, returns..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 px-4 py-2 text-xs text-[var(--color-ivory)] placeholder-[var(--color-ivory)]/40 focus:border-[var(--color-gold)] focus:outline-none"
              />
              <button
                type="button"
                onClick={startVoiceInput}
                disabled={listening}
                aria-label={listening ? 'Microphone active' : 'Ask using microphone'}
                title={listening ? 'Listening...' : 'Optional voice input (browser speech API)'}
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                  listening
                    ? 'border-red-400 bg-red-500 text-white'
                    : 'border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 text-[var(--color-gold)] hover:bg-[var(--color-gold)]/25'
                }`}
              >
                {listening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
              </button>
              <button
                type="submit"
                aria-label="Send message"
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
