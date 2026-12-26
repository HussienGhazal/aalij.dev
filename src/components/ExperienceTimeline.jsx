import React from 'react';

export default function ExperienceTimeline({ lang, t, studio, experience, education, community }) {
  const stackGroups = studio.groupedStack[lang];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-12 sm:py-16 lg:py-24 border-t border-line bg-surface/45 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-semibold text-cure">{t.experience.eyebrow}</p>
          <h2 id="experience-heading" className="text-display-section font-bold text-ink">
            {t.experience.title}
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">{t.experience.tenure}</p>
        </div>

        {/* Scroll-Drawn Hairline Timeline */}
        <div className="relative ps-7 sm:ps-9">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 start-2 sm:start-2.5 w-[1.5px] bg-line"
          />
          {/* Scroll-driven animated teal rail */}
          <div
            aria-hidden="true"
            className="timeline-draw-line absolute top-2 bottom-2 start-2 sm:start-2.5 w-[1.5px] bg-cure"
          />

          <div className="space-y-8">
            {experience.map((item, idx) => (
              <article key={item.company + idx} className="relative">
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -start-[23px] sm:-start-[30px] w-2.5 h-2.5 rounded-full border-2 border-canvas ${
                    idx === 0 ? 'bg-cure' : 'bg-ink-muted'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <h3 className="text-base font-bold text-ink">
                      {item.role[lang]}
                    </h3>
                    <span className="text-ink-muted" aria-hidden="true">·</span>
                    <span dir="ltr" className="font-mono-code text-sm font-semibold text-cure">
                      {item.company}
                    </span>
                    {item.mode && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-canvas border border-line text-ink-muted">
                        {item.mode[lang]}
                      </span>
                    )}
                  </div>

                  <span className="font-mono-code text-xs text-ink-muted shrink-0 tabular-nums">
                    {item.dates[lang]}
                  </span>
                </div>

                <ul className="space-y-1 text-sm text-ink-secondary leading-relaxed max-w-3xl">
                  {item.bullets[lang].map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cure mt-1.5 w-1 h-1 rounded-full bg-cure shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Compact Education + Community + Grouped Stack */}
        <div className="mt-12 pt-8 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education & Community */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-cure">{t.experience.eduLabel}</h3>
              <ul className="space-y-2.5">
                {education.map((ed) => (
                  <li key={ed.dates} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm">
                    <div>
                      <span className="font-semibold text-ink block">{ed.degree[lang]}</span>
                      <span className="text-xs text-ink-muted">{ed.school[lang]}</span>
                    </div>
                    <span dir="ltr" className="font-mono-code text-xs text-ink-muted shrink-0">
                      {ed.dates}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm">
              <div>
                <span className="text-xs font-semibold text-cure block mb-0.5">
                  {t.experience.communityLabel}
                </span>
                <span className="font-medium text-ink">
                  {community.role[lang]} — {community.org[lang]}
                </span>
              </div>
              <span dir="ltr" className="font-mono-code text-xs text-ink-muted shrink-0">
                {community.dates}
              </span>
            </div>
          </div>

          {/* Grouped Technical Stack (3 compact lines) */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-xs font-semibold text-cure">{t.experience.stackLabel}</h3>
            <dl className="divide-y divide-line border-y border-line">
              {stackGroups.map((group) => (
                <div key={group.label} className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                  <dt className="text-xs font-semibold text-ink sm:w-32 shrink-0">
                    {group.label}
                  </dt>
                  <dd className="text-xs sm:text-sm font-mono-code text-ink-secondary text-start">
                    <span dir="ltr" className="inline-block">{group.items}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
