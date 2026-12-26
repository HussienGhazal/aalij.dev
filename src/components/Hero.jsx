import React, { useState, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Stethoscope, Search, Activity, CheckCircle2 } from 'lucide-react';

const LinkedInIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Hero({ lang, t, profile }) {
  const [selectedLensIndex, setSelectedLensIndex] = useState(0);
  const tabRefs = useRef([]);
  const lensCases = t.hero.lens.cases;
  const activeCase = lensCases[selectedLensIndex] || lensCases[0];

  const handleTabKeyDown = (e, idx) => {
    const count = lensCases.length;
    let nextIdx = null;
    if (e.key === 'ArrowRight') {
      nextIdx = lang === 'ar' ? (idx - 1 + count) % count : (idx + 1) % count;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = lang === 'ar' ? (idx + 1) % count : (idx - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = count - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedLensIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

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

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl mb-6">
              {t.hero.subtitle}
            </p>

            {/* Core Stack Chips + Direct Developer Profiles */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <span className="text-xs font-semibold text-ink-muted me-1">
                {t.hero.stack_label}
              </span>
              {profile.stack.map((item) => (
                <span
                  key={item}
                  dir="ltr"
                  className="font-mono-code text-xs px-2.5 py-1 rounded-lg bg-surface border border-line text-ink-secondary"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-6">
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

            {/* Quiet Profile Links */}
            <div className="flex flex-wrap items-center gap-4 mb-10 text-xs font-semibold text-ink-secondary">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cure transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-cure" />
                <span dir="ltr" className="font-mono-code">github.com/HussienGhazal</span>
              </a>
              <span className="hidden sm:inline text-ink-muted" aria-hidden="true">•</span>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cure transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-cure" />
                <span dir="ltr" className="font-mono-code">linkedin.com/in/hussien-ghazal</span>
              </a>
            </div>

            {/* 4 Grounded Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 border-t border-line">
              {t.hero.pillars.map((pillar, idx) => (
                <div key={idx} className="space-y-1">
                  <span
                    dir={pillar.isMono ? 'ltr' : undefined}
                    className={`${
                      pillar.isMono ? 'font-mono-code text-sm sm:text-base whitespace-nowrap' : 'text-lg sm:text-xl'
                    } font-bold block ${idx % 2 === 0 ? 'text-cure' : 'text-ink'}`}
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
                <span dir="ltr" className="font-mono-code text-[11px] text-ink-muted shrink-0">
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
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        id={`lens-tab-${item.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls="lens-tabpanel"
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => setSelectedLensIndex(idx)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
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
              <div
                id="lens-tabpanel"
                role="tabpanel"
                aria-labelledby={`lens-tab-${activeCase.id}`}
                tabIndex={0}
                className="p-5 space-y-3.5 bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cure"
              >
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
            <div className="shrink-0 flex items-center gap-2 text-xs font-medium text-ink-muted">
              <span className="w-5 h-px bg-cure inline-block" aria-hidden="true" />
              <span>{t.hero.manifesto.tag}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
