import React from 'react';
import { Smartphone, Server, Printer, Cloud, CheckCircle2 } from 'lucide-react';

export default function ServicesSection({ t }) {
  const iconMap = {
    Smartphone,
    Server,
    Printer,
    Cloud
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 md:py-24 scroll-mt-20 border-t border-line bg-surface/55"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-mono-code font-semibold text-cure tracking-wide">
              {t.services.badge}
            </span>
            <h2
              id="services-heading"
              className="text-display-section font-bold text-ink tracking-tight"
            >
              {t.services.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
        </div>

        {/* 2x2 Architectural Capability Index */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-line rounded-2xl overflow-hidden bg-surface divide-y md:divide-y-0 md:gap-px md:bg-line">
          {t.services.items.map((service) => {
            const Icon = iconMap[service.icon] || Server;
            return (
              <article
                key={service.number}
                className="bg-surface p-6 sm:p-8 flex flex-col justify-between gap-6 hover:bg-canvas/60 transition-colors"
              >
                <div className="space-y-4">
                  {/* Number + Icon Header */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-sm font-semibold text-cure">
                      {service.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-canvas border border-line flex items-center justify-center text-cure">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                    {service.title}
                  </h3>

                  {/* Pain Solved Callout */}
                  <div className="p-3 rounded-xl bg-symptom/5 border border-symptom/20 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    <span className="font-bold text-symptom me-1.5">
                      {t.services.pain_label}
                    </span>
                    <span>{service.painSolved}</span>
                  </div>

                  {/* Engineering Description */}
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Deliverable Box */}
                  <div className="p-3.5 rounded-xl bg-cure/10 border border-cure/20 flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-cure shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-cure me-1.5">
                        {t.services.deliverable_label}
                      </span>
                      <span className="text-ink font-medium">{service.deliverable}</span>
                    </div>
                  </div>

                  {/* Capability Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {service.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-md bg-canvas border border-line text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
