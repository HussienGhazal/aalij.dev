import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Copy, Check, Terminal } from 'lucide-react';

const GitHubIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedInIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2a9.94 9.94 0 0 0-8.48 15.13L2 22l5-1.52A9.96 9.96 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.97.9.9-2.89-.2-.31a8.2 8.2 0 1 1 6.75 3.62Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.15.17-.29.19-.54.06a6.77 6.77 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.71c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06c0 1.21.88 2.38 1.01 2.55.12.16 1.74 2.66 4.21 3.72.59.25 1.05.4 1.4.52.59.18 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.07-.1-.23-.16-.48-.29Z" />
  </svg>
);

export default function Hero({ lang, t, studio, featuredProjects, onCopyEmail, onOpenCmd, onJumpToProject }) {
  const [copied, setCopied] = useState(false);

  const whatsappHref = `${studio.whatsappUrl}?text=${encodeURIComponent(t.contact.whatsappDefaultMsg)}`;

  const handleCopy = async () => {
    await onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpotlight = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const quickLinks = featuredProjects.slice(0, 3);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 overflow-hidden"
    >
      {/* Subtle Architectural Dot Grid + Cinematic Scroll Wash */}
      <div aria-hidden="true" className="hero-grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-cinematic-wash pointer-events-none absolute inset-0" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Column — 5 Tight Beats */}
          <div className="lg:col-span-7 space-y-5">
            {/* Beat 1: Eyebrow */}
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-ink-secondary">
              <span className="w-2 h-2 rounded-full bg-cure shrink-0" aria-hidden="true" />
              {lang === 'ar' ? (
                <span>
                  مطوّر برمجيات · عمل عن بُعد (<bdi dir="ltr">UTC+3</bdi>) · حماة، سوريا
                </span>
              ) : (
                <span>{t.hero.eyebrow}</span>
              )}
            </p>

            {/* Beat 2: Name + 1-sentence Value Prop */}
            <div className="space-y-3">
              <h1 id="hero-heading" className="text-display-hero font-bold text-ink tracking-tight">
                {t.hero.title}
              </h1>
              <p className="text-base sm:text-lg text-ink-secondary max-w-xl leading-relaxed">
                {t.hero.valueProp}
              </p>
            </div>

            {/* Beat 3: Single Editorial Stack Line (stays right-aligned in AR) */}
            <p className="text-start text-xs sm:text-sm font-mono-code font-medium text-ink-muted">
              <span dir="ltr" className="inline-block">
                {studio.stackLine}
              </span>
            </p>

            {/* Beat 4: 2 Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cure text-cure-ink text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all shadow-editorial"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={studio.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-surface border border-line-strong text-ink text-sm font-semibold hover:bg-elevated/70 transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-cure" />
                <span>{t.hero.ctaSecondary}</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 text-ink-muted" />
              </a>
            </div>

            {/* Beat 5: Quiet Utility Links (>=44px tap targets on mobile) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs sm:text-sm font-medium text-ink-secondary">
              {lang === 'ar' && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 -ms-2.5 rounded-lg hover:text-cure transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-cure" />
                  <span>{t.hero.whatsapp}</span>
                </a>
              )}

              <a
                href={studio.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg hover:text-cure transition-colors ${
                  lang !== 'ar' ? '-ms-2.5' : ''
                }`}
              >
                <LinkedInIcon className="w-4 h-4 text-cure" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg hover:text-cure transition-colors"
                aria-live="polite"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-cure" />
                ) : (
                  <Copy className="w-4 h-4 text-cure" />
                )}
                <span>{copied ? t.hero.copied : t.hero.copyEmail}</span>
              </button>

              {lang !== 'ar' && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg hover:text-cure transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-cure" />
                  <span>{t.hero.whatsapp}</span>
                </a>
              )}

              <button
                type="button"
                onClick={onOpenCmd}
                className="hidden lg:inline-flex items-center gap-1.5 min-h-[44px] px-2 rounded-lg text-ink-muted hover:text-ink transition-colors"
              >
                <Terminal className="w-3.5 h-3.5" />
                <kbd dir="ltr" className="font-mono-code text-xs px-1.5 py-0.5 rounded bg-surface border border-line">
                  ⌘K
                </kbd>
                <span className="text-xs">{t.hero.cmdHint}</span>
              </button>
            </div>
          </div>

          {/* Desktop-Only Live Architecture Pulse Card (hidden on mobile to keep fold tight) */}
          <aside
            onPointerMove={handleSpotlight}
            aria-label={t.hero.quickTitle}
            className="hidden lg:block lg:col-span-5 hero-rail-parallax spotlight-card editorial-card rounded-2xl p-6 shadow-editorial"
          >
            <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-line">
              <div>
                <p className="text-sm font-bold text-ink">{t.hero.quickTitle}</p>
                <p className="text-xs text-ink-muted mt-0.5">{t.hero.quickSub}</p>
              </div>
              <span dir="ltr" className="font-mono-code text-xs text-cure font-semibold">
                {studio.brand}
              </span>
            </div>

            {/* Minimal GPU-animated architecture pulse pipeline */}
            <div
              dir="ltr"
              aria-hidden="true"
              className="mb-4 px-3 py-2.5 rounded-xl bg-canvas border border-line space-y-2"
            >
              <div className="flex items-center justify-between text-[11px] font-mono-code font-semibold text-ink-secondary">
                <span>Flutter</span>
                <span>SQLite</span>
                <span>Go</span>
                <span className="text-cure">Docker</span>
              </div>
              <div className="relative h-1 rounded-full bg-line overflow-hidden">
                <div className="arch-pulse-dot absolute inset-y-0 start-0 w-1/3 rounded-full bg-cure" />
              </div>
            </div>

            <ul className="divide-y divide-line">
              {quickLinks.map((proj) => (
                <li key={proj.id}>
                  <button
                    type="button"
                    onClick={() => onJumpToProject(proj)}
                    className="w-full py-3.5 flex items-center justify-between gap-3 text-start group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span dir="ltr" className="font-mono-code text-xs text-cure font-semibold">
                          {proj.num}
                        </span>
                        <span className="text-sm font-bold text-ink group-hover:text-cure transition-colors truncate">
                          {proj.title[lang]}
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted mt-0.5 truncate">
                        {proj.shortTag[lang]}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-cure rtl:-scale-x-100 shrink-0 transition-colors" />
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
