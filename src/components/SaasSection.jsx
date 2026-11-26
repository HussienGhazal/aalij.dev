import React from 'react';
import {
  Cloud,
  ShieldCheck,
  Repeat,
  RefreshCw,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Globe
} from 'lucide-react';

export default function SaasSection({ lang, t, onSelectSaas }) {
  const benefitIcons = [Globe, ShieldCheck, Repeat, RefreshCw];

  return (
    <section
      id="saas"
      aria-labelledby="saas-heading"
      className="py-16 md:py-24 relative scroll-mt-20 border-t border-white/[0.06] bg-[#0B0E16]/75"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Cloud className="w-3.5 h-3.5" />
            <span>{t.saas.badge}</span>
          </div>
          <h2
            id="saas-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug mb-4"
          >
            {t.saas.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {t.saas.subtitle}
          </p>
        </div>

        {/* Unified Naming Callout */}
        <div className="surface-card rounded-2xl p-5 sm:p-6 mb-10 border border-emerald-500/30 bg-gradient-to-r from-[#0E161E] via-[#101C22] to-[#0E161E] text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono-code text-emerald-400 font-bold mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.saas.unified_tag}</span>
          </div>
          <p className="text-base sm:text-xl font-bold text-white leading-relaxed">
            {t.saas.unified_label}
          </p>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-3xl mx-auto">
            {t.saas.unified_note}
          </p>
        </div>

        {/* 4 Key SaaS Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {t.saas.benefits.map((item, idx) => {
            const IconComponent = benefitIcons[idx] || Cloud;
            return (
              <article
                key={idx}
                className="surface-card rounded-2xl p-6 flex flex-col justify-between border border-white/[0.08] hover:border-emerald-500/30 transition-all duration-300"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-4">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Practical Use Cases + Conversion CTA */}
        <div className="surface-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] bg-[#0D1118]">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 flex-1">
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t.saas.examples_title}
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {t.saas.examples.map((example, eIdx) => (
                  <li
                    key={eIdx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#111520] border border-white/[0.06] text-xs sm:text-sm text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={onSelectSaas}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm whitespace-nowrap active:scale-95 transition-all shadow-glow-emerald shrink-0"
            >
              <span>{t.saas.cta_btn}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
