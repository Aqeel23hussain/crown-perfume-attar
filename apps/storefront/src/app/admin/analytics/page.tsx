'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  BarChart3, 
  ArrowLeft, 
  TrendingUp, 
  Users, 
  Clock, 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Bot,
  Zap,
  ShoppingBag,
  RefreshCw
} from 'lucide-react';
import type { CrownStoreIntelligence, FamonaRecommendation } from '@crown/commerce-domain';

export default function CrownAnalyticsDashboard() {
  const [data, setData] = useState<{
    intelligence: CrownStoreIntelligence;
    recommendations: FamonaRecommendation[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [approvedActionIds, setApprovedActionIds] = useState<string[]>([]);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/analytics');
      if (res.ok) {
        const json = await res.json();
        setData({
          intelligence: json.intelligence,
          recommendations: json.recommendations,
        });
      }
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const formatINR = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const handleApprove = (id: string) => {
    setApprovedActionIds((prev) => [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-[var(--color-emerald)] text-[var(--color-ivory)] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-gold)]/20 pb-6 mb-8">
          <div>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1.5 text-xs text-[var(--color-gold)] hover:underline mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Atelier Orders</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg font-bold text-[var(--color-gold)]">👑</span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ivory)]">
                Crown Business Intelligence & FAMONA AI
              </h1>
            </div>
            <p className="text-xs text-[var(--color-ivory)]/70 mt-1">
              3D Virtual Fragrance World Telemetry, Journey Funnels & Autonomous Growth Advisor
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchAnalytics}
              disabled={isLoading}
              className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-4 py-2 text-xs font-semibold text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black transition-all"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh Metrics</span>
            </button>
            <Link
              href="/boutique"
              className="rounded-full border border-[var(--color-gold)] bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] shadow-md hover:opacity-95 transition-all"
            >
              Enter 3D World
            </Link>
          </div>
        </div>

        {/* 1. Executive Metric Scorecards */}
        {data && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="rounded-2xl border border-[var(--color-gold)]/30 bg-black/40 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-[var(--color-ivory)]/60">
                <span>Verified Net Sales</span>
                <DollarSign className="h-4 w-4 text-[var(--color-gold)]" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[var(--color-gold)]">
                {formatINR(data.intelligence.netSalesInPaise)}
              </p>
              <span className="mt-1 block text-[10px] text-[#25D366]">
                From {data.intelligence.totalOrders} confirmed transactions
              </span>
            </div>

            <div className="rounded-2xl border border-[var(--color-gold)]/30 bg-black/40 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-[var(--color-ivory)]/60">
                <span>Virtual Store Conversion</span>
                <TrendingUp className="h-4 w-4 text-[#25D366]" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[var(--color-ivory)]">
                {data.intelligence.cohortComparison.virtual3D.conversionRate}%
              </p>
              <span className="mt-1 block text-[10px] text-[#25D366]">
                +{data.intelligence.cohortComparison.conversionLiftPercent}% vs Standard 2D Catalog
              </span>
            </div>

            <div className="rounded-2xl border border-[var(--color-gold)]/30 bg-black/40 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-[var(--color-ivory)]/60">
                <span>Average 3D Engagement</span>
                <Clock className="h-4 w-4 text-[var(--color-gold)]" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[var(--color-ivory)]">
                {data.intelligence.avgDwellTimeMinutes} min
              </p>
              <span className="mt-1 block text-[10px] text-[var(--color-gold)]">
                Deep exploration across 4 zones
              </span>
            </div>

            <div className="rounded-2xl border border-[var(--color-gold)]/30 bg-black/40 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-[var(--color-ivory)]/60">
                <span>3D Basket Lift (AOV)</span>
                <ShoppingBag className="h-4 w-4 text-[#25D366]" />
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[var(--color-gold)]">
                +{data.intelligence.cohortComparison.aovLiftPercent}%
              </p>
              <span className="mt-1 block text-[10px] text-[#25D366]">
                {formatINR(data.intelligence.cohortComparison.virtual3D.avgOrderValueInPaise)} average order
              </span>
            </div>
          </div>
        )}

        {/* 2. Customer Journey Funnel & Cohort Comparison Grid */}
        {data && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 mb-10">
            {/* Left 7 Cols: Journey Funnel */}
            <div className="lg:col-span-7 rounded-3xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/90 p-6 sm:p-8 backdrop-blur-md shadow-xl">
              <div className="flex items-center justify-between border-b border-[var(--color-gold)]/20 pb-4 mb-6">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[var(--color-ivory)]">
                    Crown Virtual Store Journey Funnel
                  </h3>
                  <p className="text-xs text-[var(--color-ivory)]/70">
                    Step-by-step conversion progression from entry to confirmed order
                  </p>
                </div>
                <span className="rounded-full bg-[var(--color-gold)]/20 px-3 py-1 text-[11px] font-bold text-[var(--color-gold)]">
                  {data.intelligence.totalSessions} Sessions
                </span>
              </div>

              <div className="space-y-4">
                {data.intelligence.funnel.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-[var(--color-ivory)] flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-gold)]/20 text-[10px] font-bold text-[var(--color-gold)]">
                          {idx + 1}
                        </span>
                        <span>{step.stage}</span>
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[var(--color-gold)]">
                          {step.count} ({step.percentage}%)
                        </span>
                        {idx > 0 && (
                          <span className="text-[10px] text-red-400 font-medium">
                            -{step.dropoffPercentage}%
                          </span>
                        )}
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-3 w-full overflow-hidden rounded-full bg-black/50 border border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--color-gold)] to-[#D4AF37] transition-all duration-700"
                        style={{ width: `${Math.max(step.percentage, 4)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: 3D vs 2D Controlled Experiment */}
            <div className="lg:col-span-5 rounded-3xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/90 p-6 sm:p-8 backdrop-blur-md shadow-xl flex flex-col justify-between">
              <div>
                <div className="border-b border-[var(--color-gold)]/20 pb-4 mb-4">
                  <span className="font-serif text-xs uppercase tracking-widest text-[var(--color-gold)]">
                    Controlled Cohort Proof
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[var(--color-ivory)] mt-0.5">
                    3D Virtual Store vs Standard 2D Catalog
                  </h3>
                </div>

                <p className="text-xs text-[var(--color-ivory)]/75 leading-relaxed mb-6">
                  Quantifying whether interactive 3D spatial exploration in Madina Sharif architectural ambiance delivers measurable sales lift.
                </p>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-[var(--color-gold)]/40 bg-black/40 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[var(--color-gold)]">
                        👑 3D Virtual World Cohort
                      </span>
                      <span className="rounded bg-[#25D366]/20 px-2 py-0.5 text-[10px] font-bold text-[#25D366]">
                        {data.intelligence.cohortComparison.virtual3D.conversionRate}% Conv
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-white/50 block">Average Order</span>
                        <p className="font-bold text-[var(--color-ivory)]">
                          {formatINR(data.intelligence.cohortComparison.virtual3D.avgOrderValueInPaise)}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] text-white/50 block">Dwell Time</span>
                        <p className="font-bold text-[var(--color-ivory)]">
                          {data.intelligence.cohortComparison.virtual3D.avgDwellTimeSeconds}s
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white/70">
                        📄 Standard 2D Storefront
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/60">
                        {data.intelligence.cohortComparison.standard2D.conversionRate}% Conv
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-white/50 block">Average Order</span>
                        <p className="font-semibold text-white/80">
                          {formatINR(data.intelligence.cohortComparison.standard2D.avgOrderValueInPaise)}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] text-white/50 block">Dwell Time</span>
                        <p className="font-semibold text-white/80">
                          {data.intelligence.cohortComparison.standard2D.avgDwellTimeSeconds}s
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 p-3 text-center">
                <span className="text-[11px] font-bold text-[#25D366]">
                  Net Scientific Verdict: +{data.intelligence.cohortComparison.conversionLiftPercent}% Conversion Lift Driven by 3D Immersion
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 3. Zone Discovery & Revenue Heatmap Table */}
        {data && (
          <div className="rounded-3xl border border-[var(--color-gold)]/30 bg-[var(--color-emerald)]/90 p-6 sm:p-8 backdrop-blur-md shadow-xl mb-10">
            <div className="border-b border-[var(--color-gold)]/20 pb-4 mb-6">
              <h3 className="font-serif text-lg font-bold text-[var(--color-ivory)]">
                Zone Discovery & Revenue Heatmap
              </h3>
              <p className="text-xs text-[var(--color-ivory)]/70">
                Detailed footfall, dwell time, and commercial contribution across the 4 virtual boutique zones
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--color-gold)]/20 text-[10px] font-bold uppercase tracking-wider text-[var(--color-gold)]">
                    <th className="py-3 px-4">Boutique Zone</th>
                    <th className="py-3 px-4">Arabic Title</th>
                    <th className="py-3 px-4">Unique Visitors</th>
                    <th className="py-3 px-4">Avg Dwell</th>
                    <th className="py-3 px-4">Flacon Inspects</th>
                    <th className="py-3 px-4">Cart Additions</th>
                    <th className="py-3 px-4">Attributed Net Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-gold)]/10">
                  {data.intelligence.zoneBreakdown.map((zone) => (
                    <tr key={zone.zoneId} className="hover:bg-[var(--color-gold)]/5 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-[var(--color-ivory)]">
                        {zone.name}
                      </td>
                      <td className="py-3.5 px-4 font-serif text-[var(--color-gold)]/90">
                        {zone.arabicName}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-[var(--color-ivory)]">
                        {zone.visitors}
                      </td>
                      <td className="py-3.5 px-4 text-[var(--color-ivory)]/80">
                        {zone.avgDwellSeconds}s
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[var(--color-gold)]">
                        {zone.productViews}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#25D366]">
                        {zone.cartAdditions}
                      </td>
                      <td className="py-3.5 px-4 font-serif font-bold text-[var(--color-gold)]">
                        {formatINR(zone.revenueInPaise)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. FAMONA AI Autonomous Growth Advisor Panel */}
        {data && (
          <div className="rounded-3xl border border-[var(--color-gold)]/40 bg-gradient-to-b from-[#06231a] to-black p-6 sm:p-8 backdrop-blur-md shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-gold)]/20 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)]/20 text-[var(--color-gold)] shadow-[0_0_20px_rgba(197,160,89,0.3)]">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[var(--color-gold)]">
                    FAMONA AI — Business Growth Advisor
                  </h3>
                  <p className="text-xs text-[var(--color-ivory)]/70">
                    Guarded Intelligence Engine • Evidence-Based Action Recommendations
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-1 text-[10px] font-bold text-[#25D366]">
                  <ShieldCheck className="h-3 w-3" />
                  <span>Human-in-the-Loop Guardrails Active</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {data.recommendations.map((rec) => {
                const isApproved = approvedActionIds.includes(rec.id);
                return (
                  <div
                    key={rec.id}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--color-gold)]/30 bg-black/60 p-5 shadow-lg backdrop-blur-sm"
                  >
                    <div>
                      {/* Header Badge & Confidence */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="rounded bg-[var(--color-gold)]/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--color-gold)]">
                          {rec.category.replace(/_/g, ' ')}
                        </span>
                        <span className="text-[10px] font-semibold text-[#25D366]">
                          {Math.round(rec.confidenceScore * 100)}% Confidence
                        </span>
                      </div>

                      <h4 className="font-serif text-base font-bold text-[var(--color-ivory)] mb-2">
                        {rec.headline}
                      </h4>

                      {/* Fact vs Hypothesis Structure */}
                      <div className="space-y-2 text-xs text-[var(--color-ivory)]/80 mb-4">
                        <div className="rounded-lg bg-[var(--color-emerald)]/40 p-2.5 border border-white/5">
                          <strong className="text-[var(--color-gold)] text-[10px] uppercase block mb-0.5">
                            Observed Fact:
                          </strong>
                          <p>{rec.observedFact}</p>
                          <span className="text-[10px] text-white/50 mt-1 block italic">
                            Metric: {rec.metricCited}
                          </span>
                        </div>

                        <div className="rounded-lg bg-[var(--color-emerald)]/40 p-2.5 border border-white/5">
                          <strong className="text-[#25D366] text-[10px] uppercase block mb-0.5">
                            Hypothesis:
                          </strong>
                          <p>{rec.hypothesis}</p>
                        </div>

                        <div className="rounded-lg bg-[var(--color-gold)]/10 p-2.5 border border-[var(--color-gold)]/20">
                          <strong className="text-[var(--color-gold)] text-[10px] uppercase block mb-0.5">
                            Proposed Experiment:
                          </strong>
                          <p>{rec.proposedExperiment}</p>
                          <p className="mt-1 font-semibold text-[#25D366] text-[11px]">
                            Est. Impact: {rec.estimatedRevenueImpactINR}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Owner Action Approval Gate */}
                    <div className="border-t border-[var(--color-gold)]/20 pt-3 flex items-center justify-between">
                      <span className="text-[10px] text-white/50">
                        Requires Owner Confirmation
                      </span>

                      {isApproved ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#25D366]">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Experiment Scheduled</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => handleApprove(rec.id)}
                          className="flex items-center gap-1.5 rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-emerald)] hover:bg-[var(--color-gold)]/90 transition-all"
                        >
                          <Zap className="h-3.5 w-3.5" />
                          <span>Approve Experiment</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
