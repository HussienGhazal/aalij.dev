import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Globe, Search, Menu, X } from 'lucide-react';

export function AalijLogoMark({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        className="fill-surface stroke-line-strong"
        strokeWidth="1.25"
      />
      <path
        d="M25.2 12.6C22.2 9.8 16.0 10.4 15.1 14.5C14.2 18.1 18.2 19.5 24.2 19.3"
        className="stroke-cure"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.4 19.3C12.8 20.5 11.5 25.5 14.3 29.1C16.9 32.3 23.6 31.6 28.2 28.2"
        className="stroke-cure"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30.0" cy="10.8" r="2.3" className="fill-symptom" />
    </svg>
  );
}

export default function Navbar({ lang, t, studio, theme, toggleTheme, onOpenCmd }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => {
    const dlg = drawerRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dlg = drawerRef.current;
    if (dlg && dlg.open) dlg.close();
    setDrawerOpen(false);
  };

  const handleLangClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const hash = window.location.hash;
    if (hash) {
      e.preventDefault();
      window.location.assign(`${t.nav.switchHref}${hash}`);
    }
  };

  const links = [
    { href: '#projects', label: t.nav.work },
    { href: '#experience', label: t.nav.experience },
    { href: '#contact', label: t.nav.contact }
  ];

  const targetLang = lang === 'en' ? 'ar' : 'en';

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
        <div
          className={`pointer-events-auto relative mx-auto transition-all duration-300 overflow-hidden ${
            scrolled
              ? 'max-w-3xl rounded-2xl bg-canvas/88 backdrop-blur-md border border-line-strong shadow-dock px-3.5 sm:px-4 py-2'
              : 'max-w-6xl rounded-xl bg-transparent border border-transparent px-1 sm:px-2 py-2'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Brand */}
            <a
              href="#"
              className="flex items-center gap-2.5 min-h-[44px] px-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cure shrink-0"
            >
              <AalijLogoMark className="w-8 h-8 shrink-0" />
              <span dir="ltr" className="font-mono-code text-sm font-semibold text-ink">
                {studio.brand}
              </span>
            </a>

            {/* Desktop Nav */}
            <nav
              aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
              className="hidden md:flex items-center gap-1"
            >
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium text-ink-secondary hover:text-ink hover:bg-elevated/70 transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onOpenCmd}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-line bg-surface/90 text-ink-secondary hover:text-ink hover:border-line-strong text-xs font-medium transition-colors"
                aria-label={t.nav.command}
              >
                <Search className="w-3.5 h-3.5 text-cure" />
                <kbd dir="ltr" className="font-mono-code text-[11px] text-ink-muted">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-line bg-surface/90 text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
                aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
                title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <a
                href={t.nav.switchHref}
                hrefLang={targetLang}
                onClick={handleLangClick}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg border border-line bg-surface/90 text-ink-secondary hover:text-ink hover:border-line-strong text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 text-cure" />
                <span>{t.nav.switchLang}</span>
              </a>

              <button
                type="button"
                onClick={openDrawer}
                className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-line bg-surface/90 text-ink hover:border-line-strong transition-colors"
                aria-label={t.nav.menu}
                aria-expanded={drawerOpen}
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scroll-driven hairline progress bar (CSS scroll() timeline) */}
          <div
            aria-hidden="true"
            className="scroll-progress-bar absolute bottom-0 inset-x-0 h-[2px] bg-cure/85"
          />
        </div>
      </header>

      {/* Mobile Drawer */}
      <dialog
        ref={drawerRef}
        closedby="any"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
        aria-label={t.nav.menu}
        className="editorial-dialog m-0 p-0 max-w-none max-h-none w-full h-full bg-transparent border-0"
      >
        <div className="w-full max-w-xs ms-auto h-[100svh] bg-canvas border-s border-line p-6 flex flex-col justify-between shadow-editorial-lg">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-line">
              <span dir="ltr" className="font-mono-code font-semibold text-sm text-ink">
                {studio.brand}
              </span>
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label={t.nav.close}
                className="p-2 rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1">
              {links.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className="flex items-center justify-between px-3 py-3 rounded-xl text-base font-semibold text-ink hover:bg-surface transition-colors"
                >
                  <span>{link.label}</span>
                  <span dir="ltr" className="font-mono-code text-xs text-ink-muted">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onOpenCmd();
                }}
                className="mt-2 flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-cure bg-cure/10 border border-cure/25"
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  {t.nav.command}
                </span>
                <kbd dir="ltr" className="font-mono-code text-xs">⌘K</kbd>
              </button>
            </nav>
          </div>

          <a
            href={`mailto:${studio.email}`}
            className="text-center py-2.5 px-3 rounded-xl border border-line bg-surface font-mono-code text-xs text-ink-secondary hover:text-cure"
            dir="ltr"
          >
            {studio.email}
          </a>
        </div>
      </dialog>
    </>
  );
}
