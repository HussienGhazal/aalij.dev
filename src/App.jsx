import React, { useState, useEffect, useCallback } from 'react';
import { SITE_DATA } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StickyStageShowcase from './components/StickyStageShowcase';
import ExperienceTimeline from './components/ExperienceTimeline';
import ContactSection from './components/ContactSection';
import CaseStudyModal from './components/CaseStudyModal';
import CommandPalette from './components/CommandPalette';

export default function App({ locale = 'en' }) {
  const lang = locale === 'ar' ? 'ar' : 'en';
  const t = SITE_DATA.i18n[lang];
  const studio = SITE_DATA.studio;

  // Deterministic initial theme ('light') during SSR/hydration; sync OS/saved theme in useEffect
  const [theme, setTheme] = useState('light');
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [modalProject, setModalProject] = useState(null);
  const [modalShotIdx, setModalShotIdx] = useState(0);
  const [cmdOpen, setCmdOpen] = useState(false);

  // Sync resolved theme from pre-paint <html> class without hydration mismatch
  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('aalij-theme', next);
      } catch {}
      return next;
    });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(studio.email);
    } catch {}
  }, [studio.email]);

  const handleJumpToProject = useCallback((project) => {
    const idx = SITE_DATA.featuredProjects.findIndex((p) => p.id === project.id);
    if (idx !== -1) setActiveStageIdx(idx);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleOpenModal = useCallback((project, shotIndex = 0) => {
    setModalProject(project);
    setModalShotIdx(shotIndex);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-canvas text-ink flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-cure focus:text-cure-ink focus:font-semibold focus:text-sm"
      >
        {lang === 'ar' ? 'تخطّي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>
      <Navbar
        lang={lang}
        t={t}
        studio={studio}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <Hero
          lang={lang}
          t={t}
          studio={studio}
          featuredProjects={SITE_DATA.featuredProjects}
          onCopyEmail={handleCopyEmail}
          onOpenCmd={() => setCmdOpen(true)}
          onJumpToProject={handleJumpToProject}
        />

        <StickyStageShowcase
          lang={lang}
          t={t}
          featuredProjects={SITE_DATA.featuredProjects}
          archiveProjects={SITE_DATA.archiveProjects}
          activeIdx={activeStageIdx}
          setActiveIdx={setActiveStageIdx}
          onOpenModal={handleOpenModal}
        />

        <ExperienceTimeline
          lang={lang}
          t={t}
          studio={studio}
          experience={SITE_DATA.experience}
          education={SITE_DATA.education}
          community={SITE_DATA.community}
        />

        <ContactSection
          lang={lang}
          t={t}
          studio={studio}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      <footer className="border-t border-line py-8 bg-canvas">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-muted">
          <span>{t.footer.rights.replace('{year}', '2026')}</span>
          <span>
            {lang === 'ar' ? (
              <>
                مطوّر برمجيات · عمل عن بُعد (<bdi dir="ltr">UTC+3</bdi>)
              </>
            ) : (
              t.footer.note
            )}
          </span>
        </div>
      </footer>

      <CaseStudyModal
        project={modalProject}
        initialIndex={modalShotIdx}
        onClose={() => setModalProject(null)}
        lang={lang}
        t={t}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        lang={lang}
        t={t}
        studio={studio}
        featuredProjects={SITE_DATA.featuredProjects}
        theme={theme}
        toggleTheme={toggleTheme}
        onCopyEmail={handleCopyEmail}
        onSelectProject={handleJumpToProject}
      />
    </div>
  );
}
