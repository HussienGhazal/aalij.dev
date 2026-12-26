import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, ArrowUpRight, Copy, Check, Sun, Moon, Globe, Layers, Briefcase, Mail, X } from 'lucide-react';

export default function CommandPalette({
  open,
  onClose,
  lang,
  t,
  studio,
  featuredProjects,
  theme,
  toggleTheme,
  onCopyEmail,
  onSelectProject
}) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [justCopied, setJustCopied] = useState(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      setQuery('');
      setActiveIndex(0);
      dlg.showModal();
      setTimeout(() => inputRef.current?.focus(), 20);
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const actions = useMemo(() => {
    const list = [
      {
        id: 'nav-work',
        group: t.cmd.groups.navigate,
        label: t.nav.work,
        meta: '#projects',
        icon: Layers,
        run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        id: 'nav-exp',
        group: t.cmd.groups.navigate,
        label: t.nav.experience,
        meta: '#experience',
        icon: Briefcase,
        run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        id: 'nav-contact',
        group: t.cmd.groups.navigate,
        label: t.nav.contact,
        meta: '#contact',
        icon: Mail,
        run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      },
      ...featuredProjects.map((p) => ({
        id: `proj-${p.id}`,
        group: t.cmd.groups.projects,
        label: p.title[lang],
        meta: p.num,
        icon: ArrowUpRight,
        run: () => {
          onSelectProject(p);
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }
      })),
      {
        id: 'act-copy-email',
        group: t.cmd.groups.actions,
        label: `${t.hero.copyEmail} (${studio.email})`,
        meta: justCopied ? '✓' : 'Copy',
        icon: justCopied ? Check : Copy,
        keepOpen: false,
        run: () => {
          onCopyEmail();
          setJustCopied(true);
          setTimeout(() => setJustCopied(false), 1800);
        }
      },
      {
        id: 'act-theme',
        group: t.cmd.groups.actions,
        label: theme === 'dark' ? t.nav.themeLight : t.nav.themeDark,
        meta: theme === 'dark' ? 'Light' : 'Dark',
        icon: theme === 'dark' ? Sun : Moon,
        run: toggleTheme
      },
      {
        id: 'act-lang',
        group: t.cmd.groups.actions,
        label: `${t.nav.switchLang}`,
        meta: t.nav.switchHref,
        icon: Globe,
        run: () => {
          const hash = window.location.hash || '';
          window.location.assign(`${t.nav.switchHref}${hash}`);
        }
      },
      {
        id: 'act-github',
        group: t.cmd.groups.actions,
        label: 'GitHub — HussienGhazal',
        meta: '↗',
        icon: ArrowUpRight,
        run: () => window.open(studio.githubUrl, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'act-linkedin',
        group: t.cmd.groups.actions,
        label: 'LinkedIn — hussien-ghazal',
        meta: '↗',
        icon: ArrowUpRight,
        run: () => window.open(studio.linkedinUrl, '_blank', 'noopener,noreferrer')
      }
    ];
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter(
      (item) => item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)
    );
  }, [query, t, lang, featuredProjects, studio, theme, justCopied, onCopyEmail, onSelectProject, toggleTheme]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (actions.length ? (prev + 1) % actions.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (actions.length ? (prev - 1 + actions.length) % actions.length : 0));
    } else if (e.key === 'Enter' && actions[activeIndex]) {
      e.preventDefault();
      const item = actions[activeIndex];
      onClose();
      item.run();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label={t.cmd.title}
      className="editorial-dialog w-[min(92vw,36rem)] m-auto mt-[12vh] p-0 rounded-2xl bg-surface text-ink border border-line-strong shadow-editorial-lg overflow-hidden"
    >
      <div className="flex flex-col max-h-[70vh]">
        {/* Search bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line">
          <Search className="w-4 h-4 text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            id="cmd-search-input"
            name="cmdSearch"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.cmd.placeholder}
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.nav.close}
            className="p-1 rounded-md text-ink-muted hover:text-ink hover:bg-elevated transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-2 space-y-0.5">
          {actions.length === 0 ? (
            <p className="text-center text-xs text-ink-muted py-8">{t.cmd.empty}</p>
          ) : (
            actions.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onClose();
                    item.run();
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-start text-sm transition-colors ${
                    isActive
                      ? 'bg-cure/10 text-cure font-semibold'
                      : 'text-ink-secondary hover:bg-elevated/70 hover:text-ink'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cure' : 'text-ink-muted'}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span dir="ltr" className="font-mono-code text-[11px] text-ink-muted shrink-0">
                    {item.meta}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2 border-t border-line bg-canvas/60 text-[11px] text-ink-muted flex items-center justify-between">
          <span>{t.cmd.hint}</span>
          <span dir="ltr" className="font-mono-code">Aalij.dev</span>
        </div>
      </div>
    </dialog>
  );
}
