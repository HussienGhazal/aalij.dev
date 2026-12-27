import React from 'react';

export default function ExperienceTimeline({ lang, t, studio, experience, education, community }) {
  const stackGroups = studio.groupedStack[lang];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-10 sm:py-16 lg:py-20 border-t border-line bg-surface/45 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-6 sm:mb-8 space-y-1.5">
          <p className="text-xs font-semibold text-cure">{t.experience.eyebrow}</p>
          <h2 id="experience-heading" className="text-display-section font-bold text-ink">
            {t.experience.title}
          </h2>
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{t.experience.tenure}</p>
        </div>

        {/* Scroll-Drawn Hairline Timeline */}
        <div className="relative ps-6 sm:ps-9">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 start-2 sm:start-2.5 w-[1.5px] bg-line"
          />
          <div
            aria-hidden="true"
            className="timeline-draw-line absolute top-2 bottom-2 start-2 sm:start-2.5 w-[1.5px] bg-cure"
          />

          <div className="space-y-5 sm:space-y-7">
            {experience.map((item, idx) => (
              <article key={item.company + idx} className="mc-reveal relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -start-[19px] sm:-start-[30px] w-2.5 h-2.5 rounded-full border-2 border-canvas ${
                    idx === 0 ? 'bg-cure' : 'bg-ink-muted'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="text-sm sm:text-base font-bold text-ink">
                      {item.role[lang]}
                    </h3>
                    <span className="text-ink-muted" aria-hidden="true">·</span>
                    <span dir="ltr" className="font-mono-code text-xs sm:text-sm font-semibold text-cure">
                      {item.company}
                    </span>
                    {item.mode && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-canvas border border-line text-ink-muted">
                        {item.mode[lang]}
                      </span>
                    )}
                  </div>

                  <span className="font-mono-code text-[11px] sm:text-xs text-ink-muted shrink-0 tabular-nums">
                    {item.dates[lang]}
                  </span>
                </div>

                <ul className="space-y-0.5 text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-3xl">
                  {item.bullets[lang].map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 w-1 h-1 rounded-full bg-cure shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Compact Education + Community Line + Grouped Stack */}
        <div className="mt-8 pt-6 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-6 space-y-2.5">
            <h3 className="text-sm font-bold text-cure">{t.experience.eduLabel}</h3>
            <ul className="space-y-2">
              {education.map((ed) => (
                <li key={ed.dates} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 text-xs sm:text-sm">
                  <div>
                    <span className="font-semibold text-ink">{ed.degree[lang]}</span>
                    <span className="text-xs text-ink-muted block">{ed.school[lang]}</span>
                  </div>
                  <span dir="ltr" className="font-mono-code text-[11px] text-ink-muted shrink-0">
                    {ed.dates}
                  </span>
                </li>
              ))}
              <li className="pt-1.5 border-t border-line flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 text-xs">
                <span className="text-ink-secondary">
                  {community.role[lang]} — {community.org[lang]}
                </span>
                <span dir="ltr" className="font-mono-code text-[11px] text-ink-muted shrink-0">
                  {community.dates}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            <h3 className="text-sm font-bold text-cure">{t.experience.stackLabel}</h3>
            <dl className="divide-y divide-line border-y border-line">
              {stackGroups.map((group) => (
                <div key={group.label} className="py-2 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                  <dt className="text-xs font-semibold text-ink sm:w-28 shrink-0">
                    {group.label}
                  </dt>
                  <dd className="text-xs font-mono-code text-ink-secondary text-start">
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
