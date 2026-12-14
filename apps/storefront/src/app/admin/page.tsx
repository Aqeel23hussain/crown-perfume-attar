'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Crown,
  Upload,
  Package,
  BarChart3,
  ClipboardList,
  Copy,
  Check,
  ArrowLeft,
  Sparkles,
  Download,
} from 'lucide-react';
import { SIGNATURE_FRAGRANCES } from '@crown/commerce-domain';

export default function AdminPortalPage() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'upload' | 'system'>('catalog');
  const [prices, setPrices] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    for (const item of SIGNATURE_FRAGRANCES) {
      map[item.product.id] = Math.round((item.variants[0]?.priceInPaise ?? 0) / 100);
    }
    return map;
  });
  const [copiedJson, setCopiedJson] = useState(false);

  // Image optimizer state
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [optimizedUrl, setOptimizedUrl] = useState<string | null>(null);
  const [fileStats, setFileStats] = useState<{ origKB: number; optKB: number; name: string } | null>(null);

  const handleCopyCatalog = () => {
    const updated = SIGNATURE_FRAGRANCES.map((item) => ({
      id: item.product.id,
      name: item.product.posterName,
      category: item.product.category,
      priceINR: prices[item.product.id] ?? 0,
      priceInPaise: (prices[item.product.id] ?? 0) * 100,
    }));
    navigator.clipboard.writeText(JSON.stringify(updated, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const origKB = Math.round(file.size / 1024);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setPreviewUrl(dataUrl);
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const out = canvas.toDataURL('image/webp', 0.82);
        const optKB = Math.round((out.length * 3) / 4 / 1024);
        setOptimizedUrl(out);
        setFileStats({ origKB, optKB, name: file.name.replace(/\.[^.]+$/, '.webp') });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[#03120d] text-[#FBF7EE] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D4AF37]/25 pb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] hover:underline mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Storefront</span>
            </Link>
            <div className="flex items-center gap-2.5">
              <Crown className="h-6 w-6 text-[#D4AF37]" />
              <h1 className="font-serif text-3xl font-bold text-white">
                Crown Owner &amp; Backend Portal
              </h1>
            </div>
            <p className="text-xs text-white/65 mt-1">
              Manage displayed prices, optimize &amp; prepare product images, and review store upgrades.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/analytics"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-black/40 px-4 py-2 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/15"
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Analytics</span>
            </Link>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-black/40 px-4 py-2 text-xs font-semibold text-[#D4AF37] hover:bg-[#D4AF37]/15"
            >
              <ClipboardList className="h-3.5 w-3.5" />
              <span>Enquiry Log</span>
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'catalog', label: 'Catalog & Price Editor', icon: Package },
            { id: 'upload', label: 'Image Optimizer & Uploader', icon: Upload },
            { id: 'system', label: 'System & Upgrades', icon: Sparkles },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37] text-[#041812]'
                    : 'border-[#C5A059]/30 bg-black/40 text-white/75 hover:border-[#D4AF37]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Catalog & Price Editor */}
        {activeTab === 'catalog' && (
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#06231A]/50 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-bold text-[#D4AF37]">
                Live Product Prices ({SIGNATURE_FRAGRANCES.length} items)
              </h2>
              <button
                type="button"
                onClick={handleCopyCatalog}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37]/15 px-4 py-2 text-xs font-bold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
              >
                {copiedJson ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedJson ? 'Copied JSON!' : 'Export Updated JSON'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SIGNATURE_FRAGRANCES.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-3 rounded-xl border border-[#C5A059]/25 bg-black/45 p-3"
                >
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.posterName}
                    className="h-12 w-12 rounded-lg object-cover border border-[#D4AF37]/30 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm font-bold text-white truncate">
                      {item.product.posterName}
                    </p>
                    <p className="text-[10px] text-white/50 uppercase">
                      {item.product.category.replace('_', ' ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-[#D4AF37]">₹</span>
                    <input
                      type="number"
                      value={prices[item.product.id] ?? 0}
                      onChange={(e) =>
                        setPrices((prev) => ({
                          ...prev,
                          [item.product.id]: Number(e.target.value) || 0,
                        }))
                      }
                      className="w-20 rounded border border-[#D4AF37]/40 bg-black/70 px-2 py-1 text-xs font-bold text-white focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Image Optimizer & Uploader */}
        {activeTab === 'upload' && (
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#06231A]/50 p-6 space-y-5">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#D4AF37]">
                Client-Side WebP Image Compressor
              </h2>
              <p className="text-xs text-white/70 mt-1">
                Select any bottle photo to automatically resize (max 900px) and compress to lightweight WebP before adding to <code className="text-[#F5DE96]">apps/storefront/public/products/</code>.
              </p>
            </div>

            <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#D4AF37]/40 bg-black/40 p-8 cursor-pointer hover:border-[#D4AF37] transition-colors">
              <Upload className="h-8 w-8 text-[#D4AF37] mb-2" />
              <span className="text-xs font-semibold text-white">Click to select product image (JPG / PNG / WebP)</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>

            {fileStats && optimizedUrl && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center rounded-xl border border-[#D4AF37]/30 bg-black/50 p-4">
                <div className="flex items-center gap-4">
                  {previewUrl && (
                    <img src={optimizedUrl} alt="Optimized preview" className="h-28 w-28 rounded-xl object-cover border border-[#D4AF37]/40" />
                  )}
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-white">{fileStats.name}</p>
                    <p className="text-white/60">Original: {fileStats.origKB} KB</p>
                    <p className="text-[#25D366] font-bold">Optimized WebP: {fileStats.optKB} KB</p>
                  </div>
                </div>
                <div className="flex sm:justify-end">
                  <a
                    href={optimizedUrl}
                    download={fileStats.name}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#041812]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Optimized WebP</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: System & Upgrades */}
        {activeTab === 'system' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#06231A]/50 p-6 space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#D4AF37]">WhatsApp-First Commerce</h3>
              <p className="text-xs text-white/75">Primary Number: <strong className="text-white">+91 9825140115</strong></p>
              <p className="text-xs text-white/75">Call Number: <strong className="text-white">+91 9998237861</strong></p>
              <p className="text-xs text-white/75">Instagram: <strong className="text-white">@saiyedfaizan23</strong></p>
            </div>
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#06231A]/50 p-6 space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#D4AF37]">Architecture &amp; Performance</h3>
              <p className="text-xs text-white/75">3D WebGL Runtime: <strong className="text-[#25D366]">Removed (Zero Lag)</strong></p>
              <p className="text-xs text-white/75">SEO / AEO / GEO / AIO / SXO: <strong className="text-[#25D366]">Active</strong></p>
              <p className="text-xs text-white/75">Engineered by: <strong className="text-[#F5DE96]">Famona AI</strong></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
