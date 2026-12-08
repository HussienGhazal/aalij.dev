import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Mail,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  Check,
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
  const [replyChannel, setReplyChannel] = useState('whatsapp');
  const [clientContact, setClientContact] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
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
    { id: 'web', label: t.contact.service_options.web },
    { id: 'pos', label: t.contact.service_options.pos },
    { id: 'cloud', label: t.contact.service_options.cloud }
  ];

  const getFormattedMessage = () => {
    const serviceLabel =
      serviceOptions.find((s) => s.id === selectedService)?.label || selectedService;
    const refTitle = selectedProject
      ? `${t.projects.case_prefix} ${selectedProject.caseNumber} — ${selectedProject.title[lang]}`
      : null;
    const channelText =
      replyChannel === 'whatsapp' ? t.contact.channel_whatsapp : t.contact.channel_email;

    if (lang === 'ar') {
      return `السلام عليكم فريق عالِج ديف،
أرغب في استشارة حول مشروع عبر aalij.dev:

• الاسم / المشروع: ${clientName.trim()}
• طريقة الرد المفضلة: ${channelText}${clientContact.trim() ? ` (${clientContact.trim()})` : ''}
• الخدمة المطلوبة: ${serviceLabel}${refTitle ? `\n• مثال مشابه: ${refTitle}` : ''}
• وصف المشكلة أو الفكرة: ${notes.trim()}`;
    }

    return `Hello Aalij Dev Team,
I would like to discuss a project via aalij.dev:

• Name / Business: ${clientName.trim()}
• Preferred Reply Method: ${channelText}${clientContact.trim() ? ` (${clientContact.trim()})` : ''}
• Requested Service: ${serviceLabel}${refTitle ? `\n• Similar Example: ${refTitle}` : ''}
• Problem / Idea Description: ${notes.trim()}`;
  };

  const dispatchInquiry = (via) => {
    if (!clientName.trim() || !notes.trim()) {
      setFormFeedback({ type: 'error', text: t.contact.validation_error });
      return;
    }

    setFormFeedback({ type: 'success', text: t.contact.dispatched_notice });

    if (via === 'whatsapp') {
      const text = encodeURIComponent(getFormattedMessage());
      window.open(`${profile.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
    } else {
      const subject = encodeURIComponent(
        lang === 'ar'
          ? `طلب استشارة مشروع — عالِج ديف (${clientName.trim()})`
          : `Project Consultation — Aalij Dev (${clientName.trim()})`
      );
      const body = encodeURIComponent(getFormattedMessage());
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    }
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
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
            <span className="inline-block text-xs font-mono-code font-semibold text-cure tracking-wide">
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
          {/* Left Column: Team Channels & NDA Guarantee */}
          <div className="lg:col-span-5 space-y-6">
            <div className="editorial-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-ink">{t.contact.channels_title}</h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {t.contact.channels_desc}
                </p>
              </div>

              <div className="space-y-3">
                {/* WhatsApp */}
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-canvas border border-line hover:border-cure/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cure/10 border border-cure/25 flex items-center justify-center text-cure shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-ink-muted block font-medium">
                        {t.contact.channel_whatsapp_title}
                      </span>
                      <span className="text-sm font-semibold text-ink font-mono-code" dir="ltr">
                        {profile.phone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-cure rtl:-scale-x-100 transition-colors" />
                </a>

                {/* Official Email */}
                <div className="p-3.5 rounded-xl bg-canvas border border-line hover:border-cure/50 transition-colors flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-elevated border border-line flex items-center justify-center text-cure shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs text-ink-muted block font-medium">
                        {t.contact.channel_email_title}
                      </span>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-xs sm:text-sm font-semibold text-ink hover:text-cure font-mono-code truncate block transition-colors"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmailToClipboard}
                    className="px-2.5 py-1.5 rounded-lg bg-surface border border-line hover:border-line-strong text-ink-secondary hover:text-ink text-xs font-mono-code transition-colors shrink-0"
                    title={lang === 'ar' ? 'نسخ البريد' : 'Copy Email'}
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-cure" />
                    ) : (
                      <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                    )}
                  </button>
                </div>

                {/* LinkedIn & GitHub Compact Row */}
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-canvas border border-line hover:border-line-strong transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <LinkedInIcon className="w-4 h-4 text-cure shrink-0" />
                      <span className="text-xs font-semibold text-ink truncate">
                        LinkedIn
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-ink rtl:-scale-x-100 shrink-0" />
                  </a>

                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-canvas border border-line hover:border-line-strong transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GitHubIcon className="w-4 h-4 text-cure shrink-0" />
                      <span className="text-xs font-semibold text-ink truncate">
                        GitHub
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-ink rtl:-scale-x-100 shrink-0" />
                  </a>
                </div>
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

          {/* Right Column: Initial Diagnosis Card Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                dispatchInquiry(replyChannel);
              }}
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

              {/* Row 1: Name + Preferred Channel */}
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
                  <span className="text-xs font-semibold text-ink block">
                    {t.contact.channel_label}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setReplyChannel('whatsapp')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-all ${
                        replyChannel === 'whatsapp'
                          ? 'bg-cure/10 border-cure text-cure'
                          : 'bg-canvas border-line text-ink-secondary hover:border-line-strong'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{t.contact.channel_whatsapp}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setReplyChannel('email')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-all ${
                        replyChannel === 'email'
                          ? 'bg-cure/10 border-cure text-cure'
                          : 'bg-canvas border-line text-ink-secondary hover:border-line-strong'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{t.contact.channel_email}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Optional Contact Input */}
              <div className="space-y-1.5">
                <label htmlFor="client-contact-input" className="text-xs font-semibold text-ink block">
                  {replyChannel === 'whatsapp'
                    ? t.contact.contact_value_whatsapp_label
                    : t.contact.contact_value_email_label}
                </label>
                <input
                  id="client-contact-input"
                  name="clientContact"
                  type={replyChannel === 'whatsapp' ? 'tel' : 'email'}
                  dir="ltr"
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  placeholder={
                    replyChannel === 'whatsapp'
                      ? t.contact.contact_value_whatsapp_placeholder
                      : t.contact.contact_value_email_placeholder
                  }
                  className={`w-full bg-canvas border border-line rounded-xl px-4 py-2.5 text-xs sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-cure transition-colors ${
                    lang === 'ar' ? 'text-right' : 'text-left'
                  }`}
                />
              </div>

              {/* Cure Track Selector */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-ink block">
                  {t.contact.service_label}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {serviceOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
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

              {/* Validation or Dispatch Feedback */}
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

              {/* Dispatch Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => dispatchInquiry('whatsapp')}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-cure text-cure-ink font-semibold text-xs sm:text-sm hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.contact.btn_whatsapp}</span>
                </button>

                <button
                  type="button"
                  onClick={() => dispatchInquiry('email')}
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-canvas border border-line-strong text-ink hover:bg-elevated font-semibold text-xs sm:text-sm active:scale-[0.98] transition-all"
                >
                  <Mail className="w-4 h-4 text-cure" />
                  <span>{t.contact.btn_email}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
