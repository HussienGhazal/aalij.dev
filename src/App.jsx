import React, { useState, useEffect } from 'react';
import { BRAND_DATA } from './data';
import Navbar, { AalijLogoMark } from './components/Navbar';
import Hero from './components/Hero';
import DiagnosisPhilosophy from './components/DiagnosisPhilosophy';
import ProjectsShowcase from './components/ProjectsShowcase';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';
import CaseStudyModal from './components/CaseStudyModal';
import { ArrowUp, Mail } from 'lucide-react';

const LinkedInIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

function getInitialLang() {
  if (typeof window === 'undefined') return 'ar';
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'ar' || paramLang === 'en') {
      return paramLang;
    }
    const saved = localStorage.getItem('aalij-lang');
    if (saved === 'ar' || saved === 'en') {
      return saved;
    }
  } catch {}
  const navLang = (navigator.language || '').toLowerCase();
  return navLang.startsWith('ar') ? 'ar' : 'en';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [themeOverride, setThemeOverride] = useState(() => {
    try {
      const saved = localStorage.getItem('aalij-theme');
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch {
      return null;
    }
  });
  const [systemTheme, setSystemTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });
  const [activeCaseModal, setActiveCaseModal] = useState(null);
  const [modalInitialIndex, setModalInitialIndex] = useState(0);
  const [selectedInquiryProject, setSelectedInquiryProject] = useState(null);
  const [selectedInquiryService, setSelectedInquiryService] = useState('saas');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const resolvedTheme = themeOverride || systemTheme;

  const t = BRAND_DATA.i18n[lang];
  const profile = BRAND_DATA.studio;
  const projects = BRAND_DATA.projects;

  // Sync HTML lang, dir, title, font family, and persist choice
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.metaTitle;
    if (lang === 'ar') {
      document.body.classList.remove('font-en');
      document.body.classList.add('font-ar');
    } else {
      document.body.classList.remove('font-ar');
      document.body.classList.add('font-en');
    }
    try {
      localStorage.setItem('aalij-lang', lang);
    } catch {}
  }, [lang, t.metaTitle]);

  // Listen to OS/browser dark-light changes automatically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    setSystemTheme(mediaQuery.matches ? 'dark' : 'light');
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  // Sync resolved theme class on <html> without forcing localStorage on mount
  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
  }, [resolvedTheme]);

  useEffect(() => {
    const checkScroll = () => setShowScrollTop(window.scrollY > 420);
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const toggleTheme = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    setThemeOverride(next);
    try {
      localStorage.setItem('aalij-theme', next);
    } catch {}
  };

  const handleOpenCaseModal = (project, initialIndex = 0) => {
    setActiveCaseModal(project);
    setModalInitialIndex(initialIndex);
  };

  const handleCloseCaseModal = () => {
    setActiveCaseModal(null);
  };

  const handleRequestSimilar = (project) => {
    setSelectedInquiryProject(project);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSaas = () => {
    setSelectedInquiryProject(null);
    setSelectedInquiryService('saas');
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-[100dvh] bg-canvas text-ink flex flex-col">
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={resolvedTheme}
        toggleTheme={toggleTheme}
        t={t}
        profile={profile}
      />

      <main className="flex-1">
        <Hero lang={lang} t={t} profile={profile} />
        <DiagnosisPhilosophy lang={lang} t={t} onSelectSaas={handleSelectSaas} />
        <ProjectsShowcase
          lang={lang}
          t={t}
          projects={projects}
          onOpenCaseModal={handleOpenCaseModal}
          onRequestSimilar={handleRequestSimilar}
        />
        <ServicesSection t={t} />
        <ContactSection
          lang={lang}
          t={t}
          profile={profile}
          selectedProject={selectedInquiryProject}
          setSelectedProject={setSelectedInquiryProject}
          selectedService={selectedInquiryService}
          setSelectedService={setSelectedInquiryService}
          projects={projects}
        />
      </main>

      {/* Native <dialog> Case Study Modal */}
      <CaseStudyModal
        project={activeCaseModal}
        initialIndex={modalInitialIndex}
        onClose={handleCloseCaseModal}
        onRequestSimilar={handleRequestSimilar}
        lang={lang}
        t={t}
      />

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 end-6 z-30 p-3 rounded-full bg-surface hover:bg-cure hover:text-cure-ink text-ink border border-line-strong shadow-editorial-lg transition-colors active:scale-95"
          title={lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}
          aria-label={lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Editorial Footer */}
      <footer className="bg-elevated/60 border-t border-line py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-line">
            <div className="flex items-center gap-3">
              <AalijLogoMark className="w-9 h-9 shrink-0" />
              <div className="text-start space-y-0.5">
                <div className="flex items-center gap-2 font-bold text-ink text-base">
                  <span>{profile.name[lang]}</span>
                  <span className="text-ink-muted text-xs">/</span>
                  <span dir="ltr" className="font-mono-code text-xs text-cure">
                    aalij.dev
                  </span>
                </div>
                <p className="text-xs text-ink-muted">{t.footer.brand_tag}</p>
              </div>
            </div>

            <nav
              aria-label={t.footer.nav_title}
              className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-ink-secondary"
            >
              <a href="#philosophy" className="hover:text-cure transition-colors">
                {t.nav.philosophy}
              </a>
              <a href="#projects" className="hover:text-cure transition-colors">
                {t.nav.projects}
              </a>
              <a href="#services" className="hover:text-cure transition-colors">
                {t.nav.services}
              </a>
              <a href="#contact" className="hover:text-cure transition-colors">
                {t.nav.contact}
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="w-9 h-9 rounded-lg bg-surface border border-line flex items-center justify-center text-ink-secondary hover:text-cure hover:border-cure/40 transition-colors"
                title="Email"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-surface border border-line flex items-center justify-center text-ink-secondary hover:text-cure hover:border-cure/40 transition-colors"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-surface border border-line flex items-center justify-center text-ink-secondary hover:text-cure hover:border-cure/40 transition-colors"
                title="GitHub"
                aria-label="GitHub"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-ink-muted gap-3 text-center sm:text-start">
            <div>{t.footer.rights.replace('{year}', new Date().getFullYear())}</div>
            <div className="flex items-center gap-2 font-medium text-ink-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-cure inline-block" />
              <span>{t.footer.motto}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
