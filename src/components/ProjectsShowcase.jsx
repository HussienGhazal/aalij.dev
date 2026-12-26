import React, { useState } from 'react';
import { ShieldCheck, MessageSquare, FileText, ArrowUpRight, ExternalLink } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectsShowcase({
  lang,
  t,
  projects,
  onOpenCaseModal,
  onRequestSimilar
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  const matchesFilter = (proj, filterId) => {
    if (filterId === 'all') return true;
    if (proj.categories && proj.categories.includes(filterId)) return true;
    return proj.category === filterId;
  };

  const filterOptions = [
    { id: 'all', label: t.projects.filters.all },
    { id: 'mobile', label: t.projects.filters.mobile },
    { id: 'saas', label: t.projects.filters.saas },
    { id: 'pos', label: t.projects.filters.pos }
  ].map((opt) => ({
    ...opt,
    count: projects.filter((p) => matchesFilter(p, opt.id)).length
  }));

  const filteredProjects = projects.filter((p) => matchesFilter(p, activeFilter));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 md:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-semibold text-cure tracking-wide">
              {t.projects.badge}
            </span>
            <h2
              id="projects-heading"
              className="text-display-section font-bold text-ink tracking-tight"
            >
              {t.projects.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {t.projects.subtitle}
            </p>
          </div>
        </div>

        {/* Client Confidentiality (NDA) Notice */}
        <div className="mb-8 p-4 rounded-xl bg-surface border border-line flex items-start gap-3 text-xs sm:text-sm text-ink-secondary">
          <ShieldCheck className="w-5 h-5 text-cure shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t.projects.privacy_banner}</p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label={lang === 'ar' ? 'تصنيف المشاريع' : 'Project categories'}
          className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-line"
        >
          {filterOptions.map((option) => {
            const active = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(option.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  active
                    ? 'bg-ink text-canvas border-ink'
                    : 'bg-surface text-ink-secondary border-line hover:border-line-strong hover:text-ink'
                }`}
              >
                <span>{option.label}</span>
                <span
                  dir="ltr"
                  className={`font-mono-code text-[11px] px-1.5 py-0.5 rounded ${
                    active ? 'bg-canvas/20 text-canvas' : 'bg-elevated text-ink-muted'
                  }`}
                >
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Case Files Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="editorial-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Visual Header */}
                <ProjectVisual
                  project={project}
                  lang={lang}
                  t={t}
                  onClick={() => onOpenCaseModal(project, 0)}
                />

                {/* Case Body */}
                <div className="p-5 sm:p-6 space-y-4">
                  {/* Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-cure">
                      {t.projects.case_prefix}{' '}
                      <span dir="ltr" className="font-mono-code">
                        {project.caseNumber}
                      </span>
                    </span>
                    <span className="text-ink-muted font-medium">
                      {project.sector[lang]}
                    </span>
                  </div>

                  {/* Title & Scope */}
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">
                      {project.title[lang]}
                    </h3>
                    <p className="text-xs text-ink-muted font-medium">
                      {project.scopeTag[lang]}
                    </p>
                  </div>

                  {/* Compact Problem -> Cure Summary */}
                  <div className="space-y-2.5 pt-1">
                    <div className="p-3.5 rounded-xl bg-symptom/5 border border-symptom/20 space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-symptom">
                        <span className="w-1.5 h-1.5 rounded-full bg-symptom shrink-0" />
                        <span>{t.projects.labels.symptom}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {project.symptom[lang]}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-cure/10 border border-cure/20 space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-cure">
                        <span className="w-1.5 h-1.5 rounded-full bg-cure shrink-0" />
                        <span>{t.projects.labels.cure}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-ink leading-relaxed">
                        {project.cure[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Stack Chips */}
                  {project.stack && project.stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          dir="ltr"
                          className="font-mono-code text-[11px] px-2 py-0.5 rounded-md bg-canvas border border-line text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Impact Highlight */}
                  <div className="pt-2 border-t border-line text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    <span className="font-bold text-ink me-1.5">
                      {t.projects.labels.impact}:
                    </span>
                    <span>{project.impact[lang]}</span>
                  </div>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-line flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-canvas/35">
                <button
                  type="button"
                  onClick={() => onOpenCaseModal(project, 0)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-line-strong text-ink hover:bg-elevated text-xs sm:text-sm font-semibold transition-colors"
                >
                  <FileText className="w-4 h-4 text-cure shrink-0" />
                  <span>{t.projects.open_case}</span>
                </button>

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-cure text-cure-ink hover:opacity-90 active:scale-[0.98] text-xs sm:text-sm font-semibold transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span dir="ltr" className="font-mono-code">
                      {t.projects.view_repo}
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRequestSimilar(project)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-cure text-cure-ink hover:opacity-90 active:scale-[0.98] text-xs sm:text-sm font-semibold transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.projects.request_similar}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 shrink-0" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
