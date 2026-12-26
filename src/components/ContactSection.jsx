import React, { useState, useEffect } from 'react';
import {
  Mail,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
  User,
  CheckCircle2,
  AlertCircle,
  Stethoscope
} from 'lucide-react';

const LinkedInIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function ContactSection({
  lang,
  t,
  profile,
  selectedProject,
  setSelectedProject,
  selectedService,
  setSelectedService,
  projects
}) {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [formFeedback, setFormFeedback] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      if (selectedProject.category === 'mobile') setSelectedService('mobile');
      else if (selectedProject.category === 'saas') setSelectedService('saas');
      else if (selectedProject.category === 'pos') setSelectedService('pos');
    }
  }, [selectedProject, setSelectedService]);

  const serviceOptions = [
    { id: 'saas', label: t.contact.service_options.saas },
    { id: 'mobile', label: t.contact.service_options.mobile },
    { id: 'pos', label: t.contact.service_options.pos },
    { id: 'cloud', label: t.contact.service_options.cloud },
    { id: 'hiring', label: t.contact.service_options.hiring }
  ];

  const getFormattedMessage = () => {
    const serviceLabel =
      serviceOptions.find((s) => s.id === selectedService)?.label || selectedService;
    const refTitle = selectedProject
      ? `${t.projects.case_prefix} ${selectedProject.caseNumber} — ${selectedProject.title[lang]}`
      : null;

    if (lang === 'ar') {
      return `السلام عليكم حسين،
أرغب في التواصل عبر Aalij.dev:

• الاسم / الجهة: ${clientName.trim()}${clientEmail.trim() ? `\n• البريد للرد: ${clientEmail.trim()}` : ''}
• نوع الحاجة: ${serviceLabel}${refTitle ? `\n• المشروع المرجعي: ${refTitle}` : ''}
• الوصف: ${notes.trim()}`;
    }

    return `Hello Hussien,
Reaching out via Aalij.dev:

• Name / Organization: ${clientName.trim()}${clientEmail.trim() ? `\n• Reply Email: ${clientEmail.trim()}` : ''}
• Topic: ${serviceLabel}${refTitle ? `\n• Reference Project: ${refTitle}` : ''}
• Details: ${notes.trim()}`;
  };

  const validateFields = () => {
    if (!clientName.trim() || !notes.trim()) {
      setFormFeedback({ type: 'error', text: t.contact.validation_error });
      return false;
    }
    return true;
  };

  const handleOpenEmail = (e) => {
    e.preventDefault();
    if (!validateFields()) return;
    const subject = encodeURIComponent(
      lang === 'ar'
        ? `تواصل عبر Aalij.dev — ${clientName.trim()}`
        : `Inquiry via Aalij.dev — ${clientName.trim()}`
    );
    const body = encodeURIComponent(getFormattedMessage());
    setFormFeedback({ type: 'success', text: t.contact.email_notice });
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    if (!validateFields()) return;
    try {
      await navigator.clipboard.writeText(getFormattedMessage());
      setCopiedMessage(true);
      setFormFeedback({ type: 'success', text: t.contact.copied_notice });
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setFormFeedback({ type: 'error', text: t.contact.copy_error });
    }
  };

  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {}
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24 scroll-mt-20 border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-semibold text-cure tracking-wide">
              {t.contact.badge}
            </span>
            <h2
              id="contact-heading"
              className="text-display-section font-bold text-ink tracking-tight"
            >
              {t.contact.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels & Privacy Note */}
          <div className="lg:col-span-5 space-y-6">
            <div className="editorial-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-ink">{t.contact.channels_title}</h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {t.contact.channels_desc}
                </p>
              </div>

              <div className="space-y-3">
                {/* Official Email */}
                <div className="p-3.5 rounded-xl bg-canvas border border-line hover:border-cure/50 transition-colors flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-cure/10 border border-cure/25 flex items-center justify-center text-cure shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-ink-muted block font-medium">
                        {t.contact.channel_email_title}
                      </span>
                      <a
                        href={`mailto:${profile.email}`}
                        dir="ltr"
                        className="text-xs sm:text-sm font-semibold text-ink hover:text-cure font-mono-code truncate block transition-colors"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmailToClipboard}
                    className="px-2.5 py-1.5 rounded-lg bg-surface border border-line hover:border-line-strong text-ink-secondary hover:text-ink text-xs font-medium transition-colors shrink-0"
                    title={lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                    aria-label={
                      copiedEmail
                        ? lang === 'ar'
                          ? 'تم النسخ'
                          : 'Copied'
                        : lang === 'ar'
                        ? 'نسخ البريد الإلكتروني'
                        : 'Copy email'
                    }
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-cure" />
                    ) : (
                      <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-canvas border border-line hover:border-cure/50 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-elevated border border-line flex items-center justify-center text-cure shrink-0">
                      <LinkedInIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-ink-muted block font-medium">
                        {t.contact.channel_linkedin_title}
                      </span>
                      <span dir="ltr" className="text-xs sm:text-sm font-semibold text-ink font-mono-code truncate block">
                        linkedin.com/in/hussien-ghazal
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-cure rtl:-scale-x-100 shrink-0 transition-colors" />
                </a>

                {/* GitHub */}
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-canvas border border-line hover:border-cure/50 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-elevated border border-line flex items-center justify-center text-cure shrink-0">
                      <GitHubIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-ink-muted block font-medium">
                        {t.contact.channel_github_title}
                      </span>
                      <span dir="ltr" className="text-xs sm:text-sm font-semibold text-ink font-mono-code truncate block">
                        github.com/HussienGhazal
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-cure rtl:-scale-x-100 shrink-0 transition-colors" />
                </a>
              </div>

              <div className="pt-4 border-t border-line flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed">
                <MapPin className="w-4 h-4 text-cure shrink-0 mt-0.5" />
                <span>{profile.location[lang]}</span>
              </div>

              <div className="p-4 rounded-xl bg-cure/10 border border-cure/20 text-xs text-ink leading-relaxed flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-cure shrink-0 mt-0.5" />
                <span>{t.contact.nda_guarantee}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Simplified Project Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleOpenEmail}
              noValidate
              className="editorial-card rounded-2xl p-6 sm:p-8 space-y-5 shadow-editorial"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-line">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-ink">
                    {t.contact.form_title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary mt-1">
                    {t.contact.form_desc}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-cure/10 border border-cure/20 flex items-center justify-center text-cure shrink-0">
                  <Stethoscope className="w-4 h-4" />
                </div>
              </div>

              {/* Attached Reference Case */}
              {selectedProject && (
                <div className="p-3.5 rounded-xl bg-cure/10 border border-cure/25 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <span className="text-cure font-semibold block">
                      {t.contact.ref_attached_label}
                    </span>
                    <span className="font-bold text-ink truncate block">
                      {t.projects.case_prefix} {selectedProject.caseNumber} — {selectedProject.title[lang]}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-line text-ink-secondary hover:text-ink transition-colors shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{lang === 'ar' ? 'إزالة' : 'Clear'}</span>
                  </button>
                </div>
              )}

              {/* Row 1: Name + Optional Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="client-name-input" className="text-xs font-semibold text-ink block">
                    {t.contact.name_label}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-ink-muted absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                    <input
                      id="client-name-input"
                      name="clientName"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        if (formFeedback?.type === 'error') setFormFeedback(null);
                      }}
                      placeholder={t.contact.name_placeholder}
                      className="w-full bg-canvas border border-line rounded-xl ps-10 pe-4 py-2.5 text-xs sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-cure transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="client-email-input" className="text-xs font-semibold text-ink block">
                    {t.contact.email_label}
                  </label>
                  <input
                    id="client-email-input"
                    name="clientEmail"
                    type="email"
                    dir="ltr"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder={t.contact.email_placeholder}
                    className={`w-full bg-canvas border border-line rounded-xl px-4 py-2.5 text-xs sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-cure transition-colors ${
                      lang === 'ar' ? 'text-right' : 'text-left'
                    }`}
                  />
                </div>
              </div>

              {/* Service Topic Selector */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-ink block">
                  {t.contact.service_label}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {serviceOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selectedService === option.id}
                      onClick={() => setSelectedService(option.id)}
                      className={`p-3 rounded-xl text-xs font-medium text-start transition-all border ${
                        selectedService === option.id
                          ? 'bg-cure/10 border-cure text-ink font-semibold'
                          : 'bg-canvas border-line text-ink-secondary hover:border-line-strong'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reference Case Select */}
              <div className="space-y-1.5">
                <label htmlFor="reference-project-select" className="text-xs font-semibold text-ink block">
                  {t.contact.ref_label}
                </label>
                <select
                  id="reference-project-select"
                  name="referenceProject"
                  value={selectedProject?.id || ''}
                  onChange={(e) => {
                    const found = projects.find((item) => item.id === e.target.value);
                    setSelectedProject(found || null);
                  }}
                  className="w-full bg-canvas border border-line rounded-xl px-4 py-2.5 text-xs sm:text-sm text-ink focus:outline-none focus:border-cure"
                >
                  <option value="">{t.contact.ref_placeholder}</option>
                  {projects.map((proj) => (
                    <option key={proj.id} value={proj.id}>
                      {t.projects.case_prefix} {proj.caseNumber} — {proj.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Brief Problem Description */}
              <div className="space-y-1.5">
                <label htmlFor="inquiry-notes-textarea" className="text-xs font-semibold text-ink block">
                  {t.contact.notes_label}
                </label>
                <textarea
                  id="inquiry-notes-textarea"
                  name="inquiryNotes"
                  rows={3}
                  required
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    if (formFeedback?.type === 'error') setFormFeedback(null);
                  }}
                  placeholder={t.contact.notes_placeholder}
                  className="w-full bg-canvas border border-line rounded-xl px-4 py-3 text-xs sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-cure transition-colors"
                />
              </div>

              {/* Validation or Action Feedback */}
              {formFeedback && (
                <div
                  role={formFeedback.type === 'error' ? 'alert' : 'status'}
                  className={`p-3.5 rounded-xl text-xs font-medium flex items-center gap-2 border ${
                    formFeedback.type === 'success'
                      ? 'bg-cure/10 border-cure/30 text-cure'
                      : 'bg-symptom/10 border-symptom/30 text-symptom'
                  }`}
                >
                  {formFeedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{formFeedback.text}</span>
                </div>
              )}

              {/* Primary Email & Copy Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-cure text-cure-ink font-semibold text-xs sm:text-sm hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.contact.btn_email}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-canvas border border-line-strong text-ink hover:bg-elevated font-semibold text-xs sm:text-sm active:scale-[0.98] transition-all"
                >
                  {copiedMessage ? (
                    <Check className="w-4 h-4 text-cure" />
                  ) : (
                    <Copy className="w-4 h-4 text-cure" />
                  )}
                  <span>{copiedMessage ? t.contact.copied_label : t.contact.btn_copy}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
