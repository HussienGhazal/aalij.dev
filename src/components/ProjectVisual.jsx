import React from 'react';
import { Lock, Maximize2 } from 'lucide-react';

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

    case 'nutrition-hub':
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="95" r="44" className="fill-surface stroke-cure" strokeWidth="2.2" />
          <circle cx="180" cy="95" r="24" className="fill-cure/15 stroke-cure" strokeWidth="1.8" />
          <path d="M170 95L177 102L192 87" className="stroke-cure" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          {[
            { cx: 74, cy: 58, accent: false },
            { cx: 74, cy: 132, accent: true },
            { cx: 286, cy: 58, accent: true },
            { cx: 286, cy: 132, accent: false }
          ].map((node, i) => (
            <g key={i}>
              <path d={`M${node.cx} ${node.cy} L180 95`} className="stroke-line-strong" strokeWidth="1.6" strokeDasharray="4 4" />
              <circle cx={node.cx} cy={node.cy} r="18" className="fill-surface stroke-line-strong" strokeWidth="1.6" />
              <circle cx={node.cx} cy={node.cy} r="6" className={node.accent ? 'fill-symptom' : 'fill-cure'} />
            </g>
          ))}
        </svg>
      );

    case 'commerce-rtl':
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="122" y="28" width="116" height="134" rx="16" className="fill-surface stroke-line-strong" strokeWidth="2" />
          <rect x="136" y="46" width="88" height="44" rx="8" className="fill-cure/15 stroke-cure" strokeWidth="1.6" />
          <rect x="136" y="100" width="40" height="34" rx="6" className="fill-canvas stroke-line-strong" strokeWidth="1.2" />
          <rect x="184" y="100" width="40" height="34" rx="6" className="fill-canvas stroke-line-strong" strokeWidth="1.2" />
          <rect x="148" y="142" width="64" height="10" rx="5" className="fill-cure" />
          <circle cx="80" cy="70" r="14" className="fill-surface stroke-symptom" strokeWidth="2" />
          <circle cx="280" cy="118" r="14" className="fill-surface stroke-cure" strokeWidth="2" />
        </svg>
      );

    case 'loyalty-audit':
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          <circle cx="118" cy="95" r="48" className="fill-surface stroke-cure" strokeWidth="2.2" />
          <path d="M118 47V143M70 95H166M84 61L152 129M152 61L84 129" className="stroke-line-strong" strokeWidth="1.4" />
          <circle cx="118" cy="95" r="12" className="fill-cure" />
          <path d="M166 95H204" className="stroke-cure" strokeWidth="2.5" />
          <rect x="204" y="48" width="110" height="94" rx="10" className="fill-surface stroke-line-strong" strokeWidth="1.6" />
          <path d="M222 72H296M222 95H284M222 118H272" className="stroke-cure" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="294" cy="118" r="5" className="fill-symptom" />
        </svg>
      );

    case 'kitchen-pos':
    default:
      return (
        <svg viewBox="0 0 360 190" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="42" y="46" width="84" height="98" rx="10" className="fill-surface stroke-cure" strokeWidth="2" />
          <rect x="54" y="60" width="60" height="22" rx="5" className="fill-cure/15" />
          <rect x="54" y="92" width="26" height="20" rx="4" className="fill-canvas stroke-line-strong" strokeWidth="1.2" />
          <rect x="88" y="92" width="26" height="20" rx="4" className="fill-canvas stroke-line-strong" strokeWidth="1.2" />
          <path d="M126 95H166" className="stroke-cure" strokeWidth="2.5" />
          <rect x="166" y="54" width="66" height="82" rx="10" className="fill-surface stroke-symptom" strokeWidth="2" />
          <path d="M182 78H216M182 96H210M182 114H202" className="stroke-ink/40" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M232 95H264" className="stroke-cure" strokeWidth="2.5" />
          <rect x="264" y="64" width="54" height="62" rx="10" className="fill-cure/15 stroke-cure" strokeWidth="2" />
          <path d="M280 95L288 103L304 86" className="stroke-cure" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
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

  if (hasScreenshots && primaryShot) {
    return (
      <div
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        aria-label={onClick ? `${t.projects.open_case}: ${project.title[lang]}` : undefined}
        className={`relative aspect-[16/10] bg-elevated overflow-hidden border-b border-line group/img ${
          onClick ? 'cursor-pointer' : ''
        }`}
      >
        <img
          src={primaryShot.src}
          alt={project.title[lang]}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
          decoding="async"
        />

        {!compact && (
          <div className="absolute top-3 end-3 px-2.5 py-1 rounded-lg bg-surface/95 backdrop-blur-sm border border-line text-ink text-[11px] font-mono-code font-medium flex items-center gap-1.5 shadow-sm">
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
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      aria-label={onClick ? `${t.projects.open_case}: ${project.title[lang]}` : undefined}
      className={`relative aspect-[16/10] bg-elevated/65 overflow-hidden border-b border-line flex flex-col justify-between p-4 sm:p-5 ${
        onClick ? 'cursor-pointer hover:bg-elevated/85 transition-colors' : ''
      }`}
    >
      {/* Top Stamp Row */}
      <div className="flex items-center justify-between gap-2 z-10">
        <span className="font-mono-code text-[11px] font-semibold text-ink-muted px-2 py-0.5 rounded bg-surface border border-line">
          {t.projects.case_prefix} {project.caseNumber}
        </span>

        {project.isPrivateClient && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-secondary px-2 py-0.5 rounded bg-surface border border-line">
            <Lock className="w-3 h-3 text-cure shrink-0" />
            <span>{t.projects.privacy_tag}</span>
          </span>
        )}
      </div>

      {/* Bespoke Architectural Schematic */}
      <div className="flex-1 min-h-0 flex items-center justify-center py-1">
        <SchematicDiagram visualType={project.visualType} />
      </div>
    </div>
  );
}
