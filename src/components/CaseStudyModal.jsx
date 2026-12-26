import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Lock,
  Mail,
  ExternalLink,
  ArrowUpRight,
  Activity,
  Search,
  Stethoscope,
  TrendingUp
} from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function CaseStudyModal({
  project,
  initialIndex = 0,
  onClose,
  onRequestSimilar,
  lang,
  t
}) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const screenshots = project?.screenshots || [];
  const total = screenshots.length;
  const currentShot = screenshots[currentIndex];

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [project, initialIndex]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (project && !dlg.open) {
      dlg.showModal();
    } else if (!project && dlg.open) {
      dlg.close();
    }
  }, [project]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!project || total <= 1) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        lang === 'ar' ? handlePrev() : handleNext();
      } else if (e.key === 'ArrowLeft') {
        lang === 'ar' ? handleNext() : handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, total, lang, handlePrev, handleNext]);

  const isOutsideDialog = (e, dlg) => {
    const rect = dlg.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const stages = project
    ? [
        {
          num: '01',
          icon: Activity,
          label: t.projects.labels.symptom,
          text: project.symptom[lang],
          tone: 'symptom'
        },
        {
          num: '02',
          icon: Search,
          label: t.projects.labels.diagnosis,
          text: project.diagnosis[lang],
          tone: 'neutral'
        },
        {
          num: '03',
          icon: Stethoscope,
          label: t.projects.labels.cure,
          text: project.cure[lang],
          tone: 'cure'
        },
        {
          num: '04',
          icon: TrendingUp,
          label: t.projects.labels.impact,
          text: project.impact[lang],
          tone: 'cure'
        }
      ]
    : [];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      onPointerDown={(e) => {
        if (dialogRef.current) {
          pressedOutsideRef.current = isOutsideDialog(e, dialogRef.current);
        }
      }}
      onPointerUp={(e) => {
        if (
          dialogRef.current &&
          pressedOutsideRef.current &&
          isOutsideDialog(e, dialogRef.current)
        ) {
          dialogRef.current.close();
        }
        pressedOutsideRef.current = false;
      }}
      aria-labelledby={project ? 'case-modal-title' : undefined}
      className="editorial-dialog w-[min(94dvw,58rem)] max-h-[90dvh] m-auto p-0 rounded-2xl bg-surface text-ink border border-line-strong shadow-editorial-lg overflow-hidden"
    >
      {project && (
        <div className="flex flex-col max-h-[90dvh]">
          {/* Sticky Top Header */}
          <div className="px-5 sm:px-7 py-4 bg-canvas border-b border-line flex items-start justify-between gap-4 shrink-0">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-cure">
                  {t.projects.case_prefix}{' '}
                  <span dir="ltr" className="font-mono-code">
                    {project.caseNumber}
                  </span>
                </span>
                <span className="text-ink-muted" aria-hidden="true">•</span>
                <span className="text-ink-secondary font-medium">{project.sector[lang]}</span>
                {project.isPrivateClient && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface border border-line text-[11px] text-ink-muted">
                    <Lock className="w-3 h-3 text-cure" />
                    <span>{t.projects.privacy_tag}</span>
                  </span>
                )}
              </div>
              <h2
                id="case-modal-title"
                className="text-base sm:text-xl font-bold text-ink leading-snug"
              >
                {project.title[lang]}
              </h2>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className="p-2 rounded-xl border border-line bg-surface text-ink-secondary hover:text-ink hover:border-line-strong transition-colors shrink-0"
              aria-label={t.projects.modal.close}
              title={t.projects.modal.close}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* Visual Showcase: Either Interactive Gallery OR Schematic */}
            {total > 0 ? (
              <div className="space-y-3">
                <div className="relative rounded-xl overflow-hidden border border-line bg-elevated">
                  <img
                    src={currentShot?.src}
                    alt={currentShot?.caption?.[lang] || project.title[lang]}
                    width={1440}
                    height={900}
                    className="w-full max-h-[46dvh] object-contain mx-auto bg-elevated"
                  />

                  {total > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="absolute start-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-surface/90 hover:bg-cure hover:text-cure-ink text-ink border border-line-strong shadow-md transition-colors"
                        title={t.projects.modal.prev}
                        aria-label={t.projects.modal.prev}
                      >
                        {lang === 'ar' ? (
                          <ChevronRight className="w-5 h-5" />
                        ) : (
                          <ChevronLeft className="w-5 h-5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="absolute end-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-surface/90 hover:bg-cure hover:text-cure-ink text-ink border border-line-strong shadow-md transition-colors"
                        title={t.projects.modal.next}
                        aria-label={t.projects.modal.next}
                      >
                        {lang === 'ar' ? (
                          <ChevronLeft className="w-5 h-5" />
                        ) : (
                          <ChevronRight className="w-5 h-5" />
                        )}
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-ink-secondary">
                    {currentShot?.caption?.[lang]}
                  </p>
                  <span className="text-xs text-ink-muted shrink-0">
                    {t.projects.modal.slide_info
                      .replace('{current}', currentIndex + 1)
                      .replace('{total}', total)}
                  </span>
                </div>

                {total > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-16 h-11 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                          currentIndex === idx
                            ? 'border-cure opacity-100'
                            : 'border-line opacity-60 hover:opacity-100'
                        }`}
                        aria-label={t.projects.modal.slide_info
                          .replace('{current}', idx + 1)
                          .replace('{total}', total)}
                      >
                        <img src={shot.src} alt="" loading="lazy" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl overflow-hidden border border-line">
                <ProjectVisual project={project} lang={lang} t={t} compact />
                {project.isPrivateClient && (
                  <div className="px-4 py-2.5 bg-canvas border-t border-line text-xs text-ink-muted flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-cure shrink-0" />
                    <span>{t.projects.modal.nda_note}</span>
                  </div>
                )}
              </div>
            )}

            {/* 4-Stage Diagnostic Case Story */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stages.map((stage) => {
                const Icon = stage.icon;
                const boxStyle =
                  stage.tone === 'symptom'
                    ? 'bg-symptom/5 border-symptom/20'
                    : stage.tone === 'cure'
                    ? 'bg-cure/10 border-cure/25'
                    : 'bg-canvas border-line';
                const titleColor =
                  stage.tone === 'symptom'
                    ? 'text-symptom'
                    : stage.tone === 'cure'
                    ? 'text-cure'
                    : 'text-ink';

                return (
                  <div
                    key={stage.num}
                    className={`p-4 rounded-xl border ${boxStyle} space-y-2`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex items-center gap-2 text-xs font-bold ${titleColor}`}>
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{stage.label}</span>
                      </div>
                      <span dir="ltr" className="font-mono-code text-[11px] text-ink-muted">
                        {stage.num}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {stage.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Key Capabilities */}
            <div className="pt-2 space-y-2">
              <span className="text-xs font-semibold text-ink-muted block">
                {t.projects.labels.capabilities}
              </span>
              <div className="flex flex-wrap gap-2">
                {(lang === 'en' && project.capabilitiesEn
                  ? project.capabilitiesEn
                  : project.capabilities
                ).map((cap, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2.5 py-1 rounded-lg bg-canvas border border-line text-ink-secondary"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Bottom CTA */}
          <div className="px-5 sm:px-7 py-4 bg-canvas border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            <p className="text-xs sm:text-sm font-medium text-ink-secondary text-center sm:text-start">
              {t.projects.modal.cta_prompt}
            </p>
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-line-strong text-ink hover:bg-elevated font-semibold text-xs sm:text-sm transition-colors shrink-0"
                >
                  <ExternalLink className="w-4 h-4 text-cure shrink-0" />
                  <span dir="ltr" className="font-mono-code">
                    {t.projects.view_repo}
                  </span>
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onRequestSimilar(project);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cure text-cure-ink font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity shrink-0"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{t.projects.modal.cta_btn}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
