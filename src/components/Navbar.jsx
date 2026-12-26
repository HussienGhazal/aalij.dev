import React, { useState, useEffect, useRef } from 'react';
import { Globe, ArrowUpRight, Menu, X, Sun, Moon, Mail } from 'lucide-react';

export function AalijLogoMark({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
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

export default function Navbar({ lang, setLang, theme, toggleTheme, t, profile }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const sheetRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
    if (dlg && dlg.open) {
      dlg.close();
    }
    setDrawerOpen(false);
  };

  const handleDrawerCloseEvent = () => {
    setDrawerOpen(false);
  };

  const handleDrawerLinkClick = (href) => {
    closeDrawer();
    const target = document.querySelector(href);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      });
    }
  };

  const isOutsideSheet = (e) => {
    const sheet = sheetRef.current;
    if (!sheet) return false;
    const rect = sheet.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const navLinks = [
    { href: '#philosophy', label: t.nav.philosophy },
    { href: '#projects', label: t.nav.projects },
    { href: '#services', label: t.nav.services },
    { href: '#contact', label: t.nav.contact }
  ];

  const langToggleLabel = lang === 'ar' ? 'EN' : 'عربي';
  const langToggleAria =
    lang === 'ar' ? 'EN — Switch to English' : 'عربي — التبديل إلى العربية';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-canvas/95 backdrop-blur-md border-b border-line py-3 shadow-editorial'
            : 'bg-canvas/75 backdrop-blur-sm border-b border-line py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Editorial Brand Mark */}
            <a
              href="#"
              className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cure rounded-lg"
            >
              <AalijLogoMark className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <div className="flex flex-col leading-tight">
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-bold tracking-tight text-ink">
                    {profile.name[lang]}
                  </span>
                  {lang === 'ar' && (
                    <>
                      <span className="text-ink-muted text-xs" aria-hidden="true">
                        /
                      </span>
                      <span dir="ltr" className="font-mono-code text-xs sm:text-sm font-medium text-cure">
                        aalij.dev
                      </span>
                    </>
                  )}
                </div>
                <span className="text-[11px] text-ink-muted font-medium hidden sm:block">
                  {profile.subtitle[lang]}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav
              aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
              className="hidden lg:flex items-center gap-1"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap px-3.5 py-2 text-sm font-medium text-ink-secondary hover:text-ink rounded-lg hover:bg-elevated/70 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop Utility & Primary CTA */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2.5 rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
                title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
                aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
                aria-label={langToggleAria}
              >
                <Globe className="w-3.5 h-3.5 text-cure" />
                <span className={lang === 'ar' ? 'font-mono-code' : ''} dir={lang === 'ar' ? 'ltr' : 'rtl'}>
                  {langToggleLabel}
                </span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-cure text-cure-ink hover:opacity-90 active:scale-[0.98] transition-all"
              >
                <span>{t.nav.cta}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100 shrink-0" />
              </a>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2 rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink transition-colors"
                aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
                className="px-2.5 py-2 text-xs font-semibold rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink flex items-center gap-1"
                aria-label={langToggleAria}
              >
                <Globe className="w-3.5 h-3.5 text-cure" />
                <span className={lang === 'ar' ? 'font-mono-code' : ''} dir={lang === 'ar' ? 'ltr' : 'rtl'}>
                  {langToggleLabel}
                </span>
              </button>

              <button
                type="button"
                onClick={openDrawer}
                className="p-2 rounded-lg border border-line bg-surface text-ink hover:border-line-strong transition-colors"
                aria-label={lang === 'ar' ? 'فتح القائمة' : 'Open menu'}
                aria-expanded={drawerOpen}
                aria-controls="mobile-nav-drawer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Native <dialog> Mobile Navigation Drawer */}
      <dialog
        id="mobile-nav-drawer"
        ref={drawerRef}
        onClose={handleDrawerCloseEvent}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideSheet(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideSheet(e)) {
            closeDrawer();
          }
          pressedOutsideRef.current = false;
        }}
        aria-label={lang === 'ar' ? 'قائمة التنقل' : 'Navigation menu'}
        className="mobile-drawer m-0 p-0 max-w-none max-h-none w-full h-full bg-transparent border-0"
      >
        <div
          ref={sheetRef}
          className="drawer-sheet w-full max-w-sm ms-auto bg-canvas border-s border-line h-[100svh] flex flex-col justify-between p-6 shadow-editorial-lg"
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-line">
              <div className="flex items-center gap-2.5">
                <AalijLogoMark className="w-8 h-8" />
                <div>
                  <span className="text-base font-bold text-ink block">
                    {profile.name[lang]}
                  </span>
                  <span dir="ltr" className="font-mono-code text-[11px] text-cure">
                    aalij.dev
                  </span>
                </div>
              </div>

              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                className="p-2 rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink"
                aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label={lang === 'ar' ? 'روابط التنقل' : 'Mobile links'} className="mt-6 flex flex-col gap-1.5">
              {navLinks.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleDrawerLinkClick(link.href);
                  }}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold text-ink hover:bg-surface border border-transparent hover:border-line transition-colors"
                >
                  <span>{link.label}</span>
                  <span dir="ltr" className="font-mono-code text-xs text-ink-muted">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-5 border-t border-line space-y-2.5">
            <button
              type="button"
              onClick={() => handleDrawerLinkClick('#contact')}
              className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-semibold rounded-xl bg-cure text-cure-ink hover:opacity-90 transition-opacity"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </button>

            <a
              href={`mailto:${profile.email}`}
              onClick={closeDrawer}
              className="flex items-center justify-center gap-2 w-full py-3 text-sm font-medium rounded-xl border border-line bg-surface text-ink hover:border-line-strong transition-colors"
            >
              <Mail className="w-4 h-4 text-cure" />
              <span dir="ltr" className="font-mono-code text-xs">
                {profile.email}
              </span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
