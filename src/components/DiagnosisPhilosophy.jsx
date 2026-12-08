import React from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';

export default function DiagnosisPhilosophy({ lang, t, onSelectSaas }) {
  const { philosophy } = t;
  const { comparison } = philosophy;

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="py-16 md:py-24 scroll-mt-20 border-b border-line bg-surface/55"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-mono-code font-semibold text-cure tracking-wide">
              {philosophy.badge}
            </span>
            <h2
              id="philosophy-heading"
              className="text-display-section font-bold text-ink tracking-tight"
            >
              {philosophy.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {philosophy.subtitle}
            </p>
          </div>
        </div>

        {/* 4-Stage Methodology Ledger (Clean Architectural Columns, Not Generic Icon Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-line divide-y sm:divide-y-0 sm:divide-x sm:rtl:divide-x-reverse divide-line mb-16">
          {philosophy.stages.map((stage) => (
            <article
              key={stage.number}
              className="py-6 sm:p-6 flex flex-col justify-between gap-4 hover:bg-canvas/70 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-sm font-semibold text-cure">
                  {stage.number}
                </span>
                <span className="w-8 h-px bg-line-strong" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-ink leading-snug">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Why SaaS? Editorial Side-by-Side Comparison */}
        <div className="editorial-card rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-line">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono-code font-semibold text-cure block">
                {comparison.tag}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-ink">
                {comparison.title}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {comparison.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onSelectSaas}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cure text-cure-ink text-xs sm:text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all shrink-0"
            >
              <span>{comparison.cta_btn}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
            {/* Legacy Isolated Software */}
            <div className="p-5 sm:p-6 rounded-xl bg-canvas border border-line space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-line">
                <span className="w-2.5 h-2.5 rounded-full bg-symptom shrink-0" />
                <h4 className="text-sm sm:text-base font-bold text-ink">
                  {comparison.legacy_title}
                </h4>
              </div>
              <ul className="space-y-3">
                {comparison.legacy_items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    <X className="w-4 h-4 text-symptom shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Aalij SaaS Architecture */}
            <div className="p-5 sm:p-6 rounded-xl bg-cure/5 border border-cure/25 space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-cure/15">
                <span className="w-2.5 h-2.5 rounded-full bg-cure shrink-0" />
                <h4 className="text-sm sm:text-base font-bold text-ink">
                  {comparison.aalij_title}
                </h4>
              </div>
              <ul className="space-y-3">
                {comparison.aalij_items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink font-medium leading-relaxed">
                    <Check className="w-4 h-4 text-cure shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
