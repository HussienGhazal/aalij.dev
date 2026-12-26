import React from 'react';
import { Lock, Maximize2, Code2 } from 'lucide-react';

function SchematicDiagram({ visualType }) {
  switch (visualType) {
    case 'logistics':
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          <path d="M58 130 C115 48, 175 152, 238 68 L302 68" className="stroke-cure" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="58" cy="130" r="14" className="fill-surface stroke-symptom" strokeWidth="2.5" />
          <circle cx="58" cy="130" r="4" className="fill-symptom" />
          <rect x="148" y="88" width="64" height="32" rx="8" className="fill-surface stroke-cure" strokeWidth="2" />
          <path d="M164 104H196" className="stroke-cure" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="302" cy="68" r="16" className="fill-cure/15 stroke-cure" strokeWidth="2.5" />
          <path d="M296 68L300 72L309 63" className="stroke-cure" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="40" y="34" width="90" height="24" rx="6" className="fill-surface stroke-line-strong" strokeWidth="1.2" />
          <path d="M52 46H118" className="stroke-ink/35" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'silent-print':
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="56" width="84" height="78" rx="10" className="fill-surface stroke-line-strong" strokeWidth="1.5" />
          <path d="M48 76H104M48 92H92M48 108H84" className="stroke-ink/35" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M118 95H242" className="stroke-cure" strokeWidth="2.5" strokeDasharray="4 4" />
          <rect x="146" y="74" width="68" height="42" rx="10" className="fill-cure/15 stroke-cure" strokeWidth="2" />
          <circle cx="180" cy="95" r="9" className="fill-cure" />
          <rect x="242" y="60" width="84" height="70" rx="10" className="fill-surface stroke-cure" strokeWidth="2" />
          <rect x="258" y="42" width="52" height="24" rx="4" className="fill-surface stroke-line-strong" strokeWidth="1.2" />
          <rect x="258" y="112" width="52" height="36" rx="4" className="fill-canvas stroke-cure" strokeWidth="1.5" />
          <path d="M268 124H300M268 134H292" className="stroke-cure/70" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'fintech-shield':
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="42" y="52" width="66" height="86" rx="10" className="fill-surface stroke-line-strong" strokeWidth="1.5" />
          <path d="M56 78H94M56 94H86M56 110H78" className="stroke-ink/35" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M108 95H148" className="stroke-symptom" strokeWidth="2.5" />
          <path d="M180 42L218 58V94C218 120 199 138 180 148C161 138 142 120 142 94V58L180 42Z" className="fill-cure/10 stroke-cure" strokeWidth="2.2" />
          <path d="M168 95L176 103L193 85" className="stroke-cure" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M218 95H254" className="stroke-cure" strokeWidth="2.5" />
          <rect x="254" y="52" width="66" height="86" rx="10" className="fill-surface stroke-cure" strokeWidth="2" />
          <circle cx="287" cy="84" r="12" className="fill-cure/15 stroke-cure" strokeWidth="2" />
          <path d="M268 114H306" className="stroke-cure/70" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'offline-sync':
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="54" width="98" height="82" rx="12" className="fill-surface stroke-cure" strokeWidth="2.2" />
          <path d="M64 80H122M64 98H106" className="stroke-ink/40" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="64" y="112" width="44" height="12" rx="6" className="fill-cure" />
          <path d="M158 78C178 58 206 58 224 78" className="stroke-cure" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M224 112C204 132 176 132 158 112" className="stroke-symptom" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
          <path d="M242 104C242 84 258 68 278 68C294 68 308 79 312 94C322 96 328 105 328 115C328 127 318 136 306 136H258C248 136 242 128 242 118V104Z" className="fill-surface stroke-line-strong" strokeWidth="1.8" />
          <circle cx="284" cy="108" r="7" className="fill-cure" />
        </svg>
      );

    case 'multi-tenant':
    default:
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          {[54, 146, 238].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="42" width="68" height="62" rx="10" className="fill-surface stroke-cure" strokeWidth="1.8" />
              <path d={`M${x + 14} 64H${x + 54}M${x + 14} 80H${x + 42}`} className="stroke-ink/40" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx={x + 50} cy="86" r="5" className={idx === 1 ? 'fill-symptom' : 'fill-cure'} />
              <path d={`M${x + 34} 104V128`} className="stroke-line-strong" strokeWidth="2" strokeDasharray="3 3" />
            </g>
          ))}
          <rect x="64" y="128" width="232" height="28" rx="8" className="fill-cure/15 stroke-cure" strokeWidth="2" />
          <path d="M92 142H268" className="stroke-cure" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function ProjectVisual({
  project,
  lang,
  t,
  onClick,
  compact = false
}) {
  const hasScreenshots = project.screenshots && project.screenshots.length > 0;
  const primaryShot = hasScreenshots ? project.screenshots[0] : null;
  const isInteractive = Boolean(onClick);
  const WrapperTag = isInteractive ? 'button' : 'div';
  const wrapperProps = isInteractive
    ? {
        type: 'button',
        onClick,
        'aria-label': `${t.projects.open_case}: ${project.title[lang]}`
      }
    : {};

  if (hasScreenshots && primaryShot) {
    return (
      <div className="relative aspect-[16/10] bg-elevated overflow-hidden border-b border-line group/img">
        <WrapperTag
          {...wrapperProps}
          className={`block w-full h-full text-start ${
            isInteractive
              ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cure'
              : ''
          }`}
        >
          <img
            src={primaryShot.src}
            alt={isInteractive ? '' : project.title[lang]}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
          />
        </WrapperTag>

        {!compact && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 end-3 px-2.5 py-1 rounded-lg bg-surface/95 backdrop-blur-sm border border-line text-ink text-[11px] font-medium flex items-center gap-1.5 shadow-sm"
          >
            <Maximize2 className="w-3 h-3 text-cure" />
            <span>
              {t.projects.screens_count.replace('{count}', project.screenshots.length)}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] bg-elevated/65 overflow-hidden border-b border-line">
      <WrapperTag
        {...wrapperProps}
        className={`w-full h-full flex flex-col justify-end p-4 sm:p-5 pt-12 text-start ${
          isInteractive
            ? 'cursor-pointer hover:bg-elevated/85 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cure'
            : ''
        }`}
      >
        {/* Architectural Schematic */}
        <div className="w-full flex-1 min-h-0 flex items-center justify-center py-1">
          <SchematicDiagram visualType={project.visualType} />
        </div>
      </WrapperTag>

      {/* Top Stamp Row (sibling overlay so button accessible name has zero mismatch) */}
      <div
        aria-hidden={isInteractive ? 'true' : undefined}
        className="pointer-events-none absolute top-4 inset-x-4 sm:top-5 sm:inset-x-5 flex items-center justify-between gap-2 z-10"
      >
        <span className="text-[11px] font-semibold text-ink-muted px-2 py-0.5 rounded bg-surface border border-line">
          {t.projects.case_prefix}{' '}
          <span dir="ltr" className="font-mono-code">
            {project.caseNumber}
          </span>
        </span>

        {project.isPrivateClient ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-secondary px-2 py-0.5 rounded bg-surface border border-line">
            <Lock className="w-3 h-3 text-cure shrink-0" />
            <span>{t.projects.privacy_tag}</span>
          </span>
        ) : project.repoUrl ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-cure px-2 py-0.5 rounded bg-surface border border-cure/30">
            <Code2 className="w-3 h-3 shrink-0" />
            <span>{t.projects.open_source_tag}</span>
          </span>
        ) : null}
      </div>
    </div>
  );
}
