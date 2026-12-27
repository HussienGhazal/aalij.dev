import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink, AlertCircle } from 'lucide-react';

export default function CaseStudyModal({ project, initialIndex = 0, onClose, lang, t }) {
  const dialogRef = useRef(null);
  const [shotIdx, setShotIdx] = useState(initialIndex);

  const shots = project?.screenshots || [];
  const total = shots.length;
  const activeShot = shots[shotIdx];

  useEffect(() => {
    setShotIdx(initialIndex);
  }, [project, initialIndex]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (project && !dlg.open) dlg.showModal();
    else if (!project && dlg.open) dlg.close();
  }, [project]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setShotIdx((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setShotIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!project || total <= 1) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') lang === 'ar' ? handlePrev() : handleNext();
      if (e.key === 'ArrowLeft') lang === 'ar' ? handleNext() : handlePrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, total, lang, handleNext, handlePrev]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby={project ? 'case-modal-title' : undefined}
      className="editorial-dialog w-[min(94vw,54rem)] max-h-[90dvh] m-auto p-0 rounded-2xl bg-surface text-ink border border-line-strong shadow-editorial-lg overflow-hidden"
    >
      {project && (
        <div className="flex flex-col max-h-[90dvh]">
          <div className="px-5 sm:px-6 py-4 bg-canvas border-b border-line flex items-start justify-between gap-4 shrink-0">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {project.num && (
                  <span dir="ltr" className="font-mono-code font-semibold text-cure">
                    {project.num}
                  </span>
                )}
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                    project.isStaging
                      ? 'bg-symptom/10 text-symptom border-symptom/30'
                      : 'bg-cure/10 text-cure border-cure/25'
                  }`}
                >
                  {project.badge[lang]}
                </span>
              </div>
              <h2 id="case-modal-title" className="text-lg font-bold text-ink leading-snug">
                {project.title[lang]}
              </h2>
            </div>

            <button
              type="button"
              autoFocus
              onClick={onClose}
              aria-label={t.modal.close}
              className="p-2 rounded-xl border border-line bg-surface text-ink-secondary hover:text-ink shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {total > 0 && activeShot && (
              <div className="space-y-2.5">
                <div className="relative rounded-xl overflow-hidden border border-line bg-elevated">
                  <picture>
                    <source type="image/webp" srcSet={activeShot.srcSet} sizes="(max-width: 768px) 92vw, 800px" />
                    <img
                      src={activeShot.src}
                      alt={activeShot.caption[lang]}
                      width={activeShot.width || 1440}
                      height={activeShot.height || 900}
                      className="w-full max-h-[54dvh] object-contain mx-auto bg-elevated"
                    />
                  </picture>

                  {total > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={t.modal.prev}
                        className="absolute start-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-surface/90 text-ink border border-line-strong hover:bg-cure hover:text-cure-ink transition-colors"
                      >
                        {lang === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label={t.modal.next}
                        className="absolute end-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-surface/90 text-ink border border-line-strong hover:bg-cure hover:text-cure-ink transition-colors"
                      >
                        {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                    </>
                  )}
                </div>
                <p className="text-xs text-ink-secondary">{activeShot.caption[lang]}</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-canvas border border-line space-y-1">
                <h3 className="text-xs font-bold text-ink">{t.modal.challenge}</h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{project.outcome[lang]}</p>
              </div>

              <div className="p-4 rounded-xl bg-symptom/5 border border-symptom/25 space-y-1">
                <h3 className="text-xs font-bold text-symptom inline-flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{t.modal.constraint}</span>
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{project.constraint[lang]}</p>
              </div>

              <div className="p-4 rounded-xl bg-canvas border border-line space-y-1">
                <h3 className="text-xs font-bold text-ink">{t.modal.solution}</h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{project.solution[lang]}</p>
              </div>

              <div className="p-4 rounded-xl bg-cure/10 border border-cure/25 space-y-1">
                <h3 className="text-xs font-bold text-cure">{t.modal.outcome}</h3>
                <p className="text-xs sm:text-sm text-ink leading-relaxed">{project.impact[lang]}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tag) => (
                  <span
                    key={tag}
                    dir="ltr"
                    className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-md bg-canvas border border-line text-ink-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cure text-cure-ink text-xs font-semibold hover:opacity-90"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
