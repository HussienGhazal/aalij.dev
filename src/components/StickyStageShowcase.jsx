import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Maximize2,
  Printer,
  Cloud,
  Server,
  ChevronDown,
  MessageSquare,
  Sparkles,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import OfflineSyncPlayground from './OfflineSyncPlayground';

function PrintRouterScene({ lang, t }) {
  const [mode, setMode] = useState('lan');
  const pr = t.printRouter;

  const layers = [
    {
      id: 'tcp',
      activeOn: 'lan',
      title: '1. RAW TCP 9100 + @PJL',
      detail: '5s timeout · PDF Direct / PostScript required'
    },
    {
      id: 'spooler',
      activeOn: 'lan',
      title: '2. Windows Spooler / CUPS lp',
      detail: '15s timeout · Local print daemon'
    },
    {
      id: 'iframe',
      activeOn: 'cloud',
      title: '3. Client-Side iframe + Blob',
      detail: 'Same-origin hidden iframe · URL.revokeObjectURL cleanup'
    }
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-bold text-ink">{pr.title}</h4>
          <p className="text-xs text-ink-muted mt-0.5">{pr.subtitle}</p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-canvas border border-line gap-1">
          <button
            type="button"
            onClick={() => setMode('lan')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              mode === 'lan'
                ? 'bg-ink text-canvas'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            <span>{pr.lanBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('cloud')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              mode === 'cloud'
                ? 'bg-cure text-cure-ink'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>{pr.cloudBtn}</span>
          </button>
        </div>
      </div>

      {/* Layered Print Routing Blueprint (LTR technical diagram) */}
      <figure dir="ltr" className="space-y-2.5 flex-1 flex flex-col justify-center">
        {layers.map((layer) => {
          const isActive = mode === layer.activeOn;
          return (
            <div
              key={layer.id}
              className={`rounded-xl border px-3.5 py-3 flex items-center justify-between gap-3 transition-all ${
                isActive
                  ? 'bg-cure/10 border-cure/40'
                  : 'bg-canvas/60 border-line opacity-50'
              }`}
            >
              <div className="min-w-0">
                <div className={`font-mono-code text-xs font-semibold ${isActive ? 'text-cure' : 'text-ink-muted'}`}>
                  {layer.title}
                </div>
                <div className="text-[11px] text-ink-secondary mt-0.5">{layer.detail}</div>
              </div>
              {isActive && (
                <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono-code font-semibold px-2 py-0.5 rounded-full bg-cure text-cure-ink">
                  <Printer className="w-3 h-3" />
                  ACTIVE
                </span>
              )}
            </div>
          );
        })}
      </figure>

      <p className="text-[11px] text-symptom font-medium flex items-start gap-1.5 pt-2 border-t border-line">
        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        <span>{pr.caveat}</span>
      </p>
    </div>
  );
}

function CarGalleryScene({ lang, project, onOpenModal }) {
  const [shotIdx, setShotIdx] = useState(0);
  const shots = project.screenshots || [];
  const active = shots[shotIdx] || shots[0];

  return (
    <div className="h-full flex flex-col justify-between gap-3">
      {/* Screen Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {shots.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setShotIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                idx === shotIdx
                  ? 'bg-ink text-canvas border-ink'
                  : 'bg-canvas text-ink-secondary border-line hover:text-ink'
              }`}
            >
              {s.label[lang]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenModal(project, shotIdx)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cure hover:underline"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'تكبير' : 'Expand'}</span>
        </button>
      </div>

      {/* Responsive WebP Frame */}
      <button
        type="button"
        onClick={() => onOpenModal(project, shotIdx)}
        className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-line bg-elevated group focus:outline-none focus-visible:ring-2 focus-visible:ring-cure"
        aria-label={active?.caption?.[lang] || project.title[lang]}
      >
        <picture>
          <source type="image/webp" srcSet={active?.srcSet} sizes="(max-width: 1024px) 92vw, 620px" />
          <img
            src={active?.src}
            srcSet={active?.srcSet}
            sizes="(max-width: 1024px) 92vw, 620px"
            alt=""
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </picture>
      </button>

      <p className="text-xs text-ink-secondary pt-1">{active?.caption?.[lang]}</p>
    </div>
  );
}

function AiWorkflowScene({ lang, t }) {
  const aw = t.aiWorkflow;
  const steps = [
    {
      icon: MessageSquare,
      title: '1. Chatwoot Webhook',
      desc: lang === 'ar' ? 'استقبال رسالة العميل وتنقية السياق' : 'Incoming message payload & context filter'
    },
    {
      icon: Sparkles,
      title: '2. Gemini 2.5 Router',
      desc: lang === 'ar' ? 'تصنيف الطلب وتجهيز مسوّدة رد منضبطة' : 'Intent triage & constrained draft response'
    },
    {
      icon: UserCheck,
      title: '3. Human Handoff',
      desc: lang === 'ar' ? 'تصعيد فوري للموظف عند الحالات الحساسة' : 'Explicit escalation for edge cases & review'
    }
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-ink">{aw.title}</h4>
        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-symptom/10 text-symptom border border-symptom/30">
          {lang === 'ar' ? 'تجريبي · ما قبل الإنتاج' : 'Staging · Pre-Production'}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 flex-1 content-center">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="rounded-xl bg-canvas border border-line px-4 py-3.5 flex items-center gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-cure/10 border border-cure/25 flex items-center justify-center text-cure shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div dir="ltr" className="font-mono-code text-xs font-semibold text-ink text-start">
                  {step.title}
                </div>
                <p className="text-xs text-ink-secondary mt-0.5">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-symptom font-medium pt-2 border-t border-line flex items-start gap-1.5">
        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        <span>{aw.note}</span>
      </p>
    </div>
  );
}

export default function StickyStageShowcase({
  lang,
  t,
  featuredProjects,
  archiveProjects,
  activeIdx,
  setActiveIdx,
  onOpenModal
}) {
  const stationRefs = useRef([]);
  const activeProject = featuredProjects[activeIdx] || featuredProjects[0];

  // Observe desktop scroll stations to update the sticky Living Stage
  useEffect(() => {
    if (typeof window === 'undefined' || !window.IntersectionObserver) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    if (!mq.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-station-idx'));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.1 }
    );

    stationRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [setActiveIdx]);

  const handleSpotlight = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const renderScene = (proj) => {
    switch (proj.sceneType) {
      case 'offline-playground':
        return <OfflineSyncPlayground lang={lang} t={t} />;
      case 'print-router':
        return <PrintRouterScene lang={lang} t={t} />;
      case 'car-gallery':
        return <CarGalleryScene lang={lang} project={proj} onOpenModal={onOpenModal} />;
      case 'ai-workflow':
      default:
        return <AiWorkflowScene lang={lang} t={t} />;
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-12 sm:py-16 lg:py-24 border-t border-line scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-semibold text-cure">{t.work.eyebrow}</p>
          <h2 id="projects-heading" className="text-display-section font-bold text-ink">
            {t.work.title}
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary">{t.work.subtitle}</p>
        </div>

        {/* MOBILE & TABLET: Compact Tab Switcher + Single Shared Stage (< 1024px) */}
        <div className="lg:hidden space-y-4">
          <div
            role="tablist"
            aria-label={t.work.eyebrow}
            className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-surface border border-line"
          >
            {featuredProjects.map((proj, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={proj.id}
                  id={`mobile-stage-tab-${proj.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="mobile-stage-panel"
                  onClick={() => setActiveIdx(idx)}
                  className={`py-2 px-1 rounded-lg text-xs font-mono-code font-semibold transition-colors ${
                    selected
                      ? 'bg-cure text-cure-ink'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {proj.num}
                </button>
              );
            })}
          </div>

          <div
            id="mobile-stage-panel"
            role="tabpanel"
            aria-labelledby={`mobile-stage-tab-${activeProject.id}`}
            className="editorial-card rounded-2xl p-4 sm:p-5 space-y-4"
          >
            {/* Mobile Project Summary */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    activeProject.isStaging
                      ? 'bg-symptom/10 text-symptom border-symptom/30'
                      : 'bg-cure/10 text-cure border-cure/25'
                  }`}
                >
                  {activeProject.badge[lang]}
                </span>
              </div>
              <h3 className="text-lg font-bold text-ink">{activeProject.title[lang]}</h3>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {activeProject.outcome[lang]}
              </p>
            </div>

            {/* Interactive Scene */}
            <div key={activeProject.id} className="stage-scene-enter pt-3 border-t border-line">
              {renderScene(activeProject)}
            </div>

            {/* Tags & Actions */}
            <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    dir="ltr"
                    className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-canvas border border-line text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenModal(activeProject, 0)}
                  className="text-xs font-semibold text-ink hover:text-cure px-2.5 py-1.5 rounded-lg border border-line-strong bg-surface"
                >
                  {t.work.openDetails}
                </button>
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold bg-cure text-cure-ink px-3 py-1.5 rounded-lg"
                  >
                    <span>{t.work.viewRepo}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP: Sticky Split Stage (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
          {/* Scrolling Stations Rail */}
          <div className="lg:col-span-5 space-y-4">
            {featuredProjects.map((proj, idx) => {
              const isActive = idx === activeIdx;
              return (
                <article
                  key={proj.id}
                  id={`station-${proj.id}`}
                  ref={(el) => {
                    stationRefs.current[idx] = el;
                  }}
                  data-station-idx={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`cursor-pointer rounded-2xl p-5 border-s-2 transition-all min-h-[195px] flex flex-col justify-between ${
                    isActive
                      ? 'bg-surface border-s-cure border border-line shadow-editorial opacity-100'
                      : 'bg-transparent border-s-line border border-transparent hover:bg-surface/50 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span dir="ltr" className="font-mono-code text-xs font-semibold text-cure">
                        {proj.num}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                          proj.isStaging
                            ? 'bg-symptom/10 text-symptom border-symptom/30'
                            : 'bg-cure/10 text-cure border-cure/25'
                        }`}
                      >
                        {proj.badge[lang]}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-ink">{proj.title[lang]}</h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {proj.outcome[lang]}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          dir="ltr"
                          className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-canvas border border-line text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenModal(proj, 0);
                        }}
                        className="text-xs font-semibold text-ink-secondary hover:text-cure"
                      >
                        {t.work.openDetails}
                      </button>
                      {proj.repoUrl && (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${proj.title[lang]} GitHub`}
                          className="p-1.5 rounded-lg bg-cure/10 text-cure hover:bg-cure hover:text-cure-ink transition-colors"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Living Stage Frame */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 self-start">
            <div
              onPointerMove={handleSpotlight}
              className="spotlight-card editorial-card rounded-2xl p-6 min-h-[455px] flex flex-col justify-between shadow-editorial-lg"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-line">
                <div className="flex items-center gap-2 min-w-0">
                  <span dir="ltr" className="font-mono-code text-xs font-semibold text-cure">
                    {activeProject.num} / 0{featuredProjects.length}
                  </span>
                  <span className="text-ink-muted" aria-hidden="true">·</span>
                  <span className="text-xs font-semibold text-ink truncate">
                    {activeProject.title[lang]}
                  </span>
                </div>
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cure hover:underline shrink-0"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div key={activeProject.id} className="stage-scene-enter flex-1 flex flex-col">
                {renderScene(activeProject)}
              </div>
            </div>
          </div>
        </div>

        {/* Compact Expandable Archive Rows (3 NDA-safe high-level systems) */}
        <div className="mt-10 pt-8 border-t border-line">
          <h3 className="text-xs font-semibold text-ink-muted mb-3">{t.work.archiveTitle}</h3>
          <div className="divide-y divide-line border-y border-line">
            {archiveProjects.map((item) => (
              <details key={item.id} className="group">
                <summary className="cursor-pointer list-none py-3.5 flex items-center justify-between gap-4 hover:text-cure transition-colors">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
                    <span dir="ltr" className="font-semibold text-sm text-ink group-hover:text-cure">
                      {item.title[lang]}
                    </span>
                    <span className="text-xs text-ink-muted">{item.type[lang]}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span dir="ltr" className="hidden sm:inline font-mono-code text-[11px] text-ink-muted">
                      {item.stack.join(' · ')}
                    </span>
                    <ChevronDown className="w-4 h-4 text-ink-muted transition-transform group-open:rotate-180" />
                  </div>
                </summary>
                <div className="pb-4 pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-ink-secondary">
                  <p className="max-w-2xl">{item.summary[lang]}</p>
                  {item.date && (
                    <span dir="ltr" className="font-mono-code text-[11px] text-ink-muted shrink-0">
                      {item.date}
                    </span>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
