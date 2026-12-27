import React, { useState } from 'react';
import { Copy, Check, Mail, ArrowUpRight, ChevronDown } from 'lucide-react';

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

export default function ContactSection({ lang, t, studio, onCopyEmail }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftNote, setDraftNote] = useState('');
  const [draftFeedback, setDraftFeedback] = useState('');

  const handleCopyEmail = async () => {
    await onCopyEmail();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const buildDraft = () => {
    const cleanName = draftName.trim().slice(0, 80);
    const cleanNote = draftNote.trim().slice(0, 900);
    if (lang === 'ar') {
      return `مرحباً حسين،\n${cleanName ? `الاسم: ${cleanName}\n` : ''}${cleanNote}`;
    }
    return `Hi Hussien,\n${cleanName ? `Name: ${cleanName}\n` : ''}${cleanNote}`;
  };

  const handleOpenDraftMail = () => {
    const subject = encodeURIComponent(
      draftName.trim()
        ? `Aalij.dev — ${draftName.trim().slice(0, 60)}`
        : 'Inquiry via Aalij.dev'
    );
    const body = encodeURIComponent(buildDraft()).slice(0, 1500);
    window.location.href = `mailto:${studio.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(`${studio.email}\n\n${buildDraft()}`);
      setDraftFeedback(`${t.contact.draftCopied} ${studio.email}`);
      setTimeout(() => setDraftFeedback(''), 3000);
    } catch {
      setDraftFeedback(studio.email);
    }
  };

  const handleSpotlight = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-12 sm:py-16 lg:py-20 border-t border-line scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          onPointerMove={handleSpotlight}
          className="mc-stage-unclip spotlight-card editorial-card rounded-2xl p-6 sm:p-8 lg:p-10 shadow-editorial space-y-6"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold text-cure">{t.contact.eyebrow}</p>
            <h2 id="contact-heading" className="text-display-section font-bold text-ink">
              {t.contact.title}
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary max-w-2xl">
              {lang === 'ar' ? (
                <>
                  متاح لفرص العمل عن بُعد، والفرق الإقليمية، والمشاريع المحدّدة النطاق (<bdi dir="ltr">UTC+3</bdi>).
                </>
              ) : (
                t.contact.subtitle
              )}
            </p>
          </div>

          {/* Primary 1-Click Direct Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cure text-cure-ink text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
              aria-live="polite"
            >
              {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedEmail ? t.contact.copied : t.contact.copyEmail}</span>
              <span dir="ltr" className="font-mono-code text-xs opacity-90 hidden sm:inline">
                ({studio.email})
              </span>
            </button>

            <a
              href={`mailto:${studio.email}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-canvas border border-line-strong text-ink text-sm font-semibold hover:bg-elevated transition-colors"
            >
              <Mail className="w-4 h-4 text-cure" />
              <span>{t.contact.openMail}</span>
            </a>

            <a
              href={studio.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-canvas border border-line text-ink-secondary hover:text-ink hover:border-line-strong text-sm font-medium transition-colors"
            >
              <GitHubIcon className="w-4 h-4 text-cure" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 text-ink-muted" />
            </a>

            <a
              href={studio.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-canvas border border-line text-ink-secondary hover:text-ink hover:border-line-strong text-sm font-medium transition-colors"
            >
              <LinkedInIcon className="w-4 h-4 text-cure" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 text-ink-muted" />
            </a>
          </div>

          {/* Collapsed Optional 2-Field Draft Helper (no fake backend submit) */}
          <details className="pt-4 border-t border-line group">
            <summary className="cursor-pointer list-none inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold text-ink-secondary hover:text-cure transition-colors">
              <span>{t.contact.draftSummary}</span>
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-open:rotate-180" />
            </summary>

            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="draft-name" className="text-xs font-semibold text-ink block">
                    {t.contact.draftName}
                  </label>
                  <input
                    id="draft-name"
                    type="text"
                    maxLength={80}
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder={t.contact.draftNamePh}
                    className="w-full min-h-[44px] rounded-xl bg-canvas border border-line px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-cure"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="draft-note" className="text-xs font-semibold text-ink block">
                    {t.contact.draftNote}
                  </label>
                  <input
                    id="draft-note"
                    type="text"
                    maxLength={900}
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder={t.contact.draftNotePh}
                    className="w-full min-h-[44px] rounded-xl bg-canvas border border-line px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-cure"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleOpenDraftMail}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] lg:min-h-[38px] px-4 rounded-lg bg-ink text-canvas text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.contact.openMail}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] lg:min-h-[38px] px-4 rounded-lg bg-canvas border border-line-strong text-ink text-xs font-semibold hover:bg-elevated transition-colors"
                >
                  <Copy className="w-3.5 h-3.5 text-cure" />
                  <span>{t.contact.copyDraft}</span>
                </button>
                {draftFeedback && (
                  <span role="status" className="text-xs font-medium text-cure">
                    {draftFeedback}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-ink-muted">{t.contact.draftHint}</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
