import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Stethoscope, Search, Activity, CheckCircle2 } from 'lucide-react';

export default function Hero({ lang, t }) {
  const [selectedLensIndex, setSelectedLensIndex] = useState(0);
  const lensCases = t.hero.lens.cases;
  const activeCase = lensCases[selectedLensIndex] || lensCases[0];

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative pt-28 pb-16 sm:pt-32 md:pt-36 md:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Editorial Typography Column */}
          <div className="lg:col-span-7 pt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-surface text-ink-secondary text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-symptom shrink-0" />
              <span>{t.hero.kicker}</span>
            </div>

            <h1
              id="hero-heading"
              className="text-display-hero font-bold text-ink tracking-tight mb-6"
            >
              {t.hero.title_line}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl mb-8">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-12">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cure text-cure-ink font-semibold text-sm sm:text-base hover:opacity-90 active:scale-[0.98] transition-all shadow-editorial"
              >
                <span>{t.hero.cta_primary}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100 shrink-0" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-surface border border-line-strong text-ink font-semibold text-sm sm:text-base hover:bg-elevated/60 transition-colors"
              >
                <span>{t.hero.cta_secondary}</span>
                <ArrowDown className="w-4 h-4 text-cure shrink-0" />
              </a>
            </div>

            {/* 4 Grounded Team Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 border-t border-line">
              {t.hero.pillars.map((pillar, idx) => (
                <div key={idx} className="space-y-1">
                  <span
                    className={`font-mono-code text-xl sm:text-2xl font-semibold block ${
                      idx % 2 === 0 ? 'text-cure' : 'text-ink'
                    }`}
                  >
                    {pillar.value}
                  </span>
                  <span className="text-xs text-ink-muted leading-snug block">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Diagnostic Lens Card */}
          <div className="lg:col-span-5">
            <aside
              aria-label={t.hero.lens.header}
              className="editorial-card rounded-2xl overflow-hidden shadow-editorial"
            >
              {/* Lens Header */}
              <div className="px-5 py-4 bg-elevated/70 border-b border-line flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-line flex items-center justify-center text-cure">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-ink leading-tight">
                      {t.hero.lens.header}
                    </h2>
                    <p className="text-[11px] text-ink-muted leading-tight mt-0.5">
                      {t.hero.lens.sub}
                    </p>
                  </div>
                </div>
                <span className="font-mono-code text-[11px] text-ink-muted shrink-0">
                  0{selectedLensIndex + 1} / 0{lensCases.length}
                </span>
              </div>

              {/* Interactive Symptom Selector Tabs */}
              <div className="px-5 pt-4 pb-3 border-b border-line bg-surface">
                <div role="tablist" aria-label={t.hero.lens.header} className="grid grid-cols-3 gap-2">
                  {lensCases.map((item, idx) => {
                    const isSelected = idx === selectedLensIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedLensIndex(idx)}
                        className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-all text-center border ${
                          isSelected
                            ? 'bg-ink text-canvas border-ink'
                            : 'bg-canvas text-ink-secondary border-line hover:border-line-strong hover:text-ink'
                        }`}
                      >
                        {item.tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Diagnosis Breakdown */}
              <div className="p-5 space-y-3.5 bg-surface">
                {/* 1. Surface Symptom */}
                <div className="p-3.5 rounded-xl bg-symptom/5 border border-symptom/20 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-symptom">
                    <Activity className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.hero.lens.symptom_label}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {activeCase.symptom}
                  </p>
                </div>

                {/* 2. Root Diagnosis */}
                <div className="p-3.5 rounded-xl bg-canvas border border-line space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
                    <Search className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                    <span>{t.hero.lens.diagnosis_label}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {activeCase.diagnosis}
                  </p>
                </div>

                {/* 3. Aalij Digital Cure */}
                <div className="p-3.5 rounded-xl bg-cure/10 border border-cure/25 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-cure">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.hero.lens.cure_label}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink font-medium leading-relaxed">
                    {activeCase.cure}
                  </p>
                  <div className="pt-1.5 border-t border-cure/15 text-[11px] font-semibold text-cure">
                    {activeCase.outcome}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Editorial Manifesto Strip */}
        <div className="mt-14 pt-8 border-y border-line py-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <blockquote className="text-base sm:text-xl font-semibold text-ink leading-relaxed max-w-4xl">
              &ldquo;{t.hero.manifesto.quote}&rdquo;
            </blockquote>
            <div className="shrink-0 flex items-center gap-2 text-xs font-mono-code text-ink-muted">
              <span className="w-5 h-px bg-cure inline-block" />
              <span>{t.hero.manifesto.tag}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
