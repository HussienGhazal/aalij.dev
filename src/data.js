// Single source of truth for EN (/) and AR (/ar/) content on Aalij.dev
import body480 from './assets/images/car-inspection/body-480.webp';
import body720 from './assets/images/car-inspection/body-720.webp';
import body1440 from './assets/images/car-inspection/body-1440.webp';
import cardBody480 from './assets/images/car-inspection/card-body-480.webp';
import cardBody720 from './assets/images/car-inspection/card-body-720.webp';
import dyno480 from './assets/images/car-inspection/dyno-480.webp';
import dyno720 from './assets/images/car-inspection/dyno-720.webp';
import dyno1440 from './assets/images/car-inspection/dyno-1440.webp';
import cardDyno480 from './assets/images/car-inspection/card-dyno-480.webp';
import cardDyno720 from './assets/images/car-inspection/card-dyno-720.webp';
import templates480 from './assets/images/car-inspection/templates-480.webp';
import templates720 from './assets/images/car-inspection/templates-720.webp';
import templates1440 from './assets/images/car-inspection/templates-1440.webp';
import cardTemplates480 from './assets/images/car-inspection/card-templates-480.webp';
import cardTemplates720 from './assets/images/car-inspection/card-templates-720.webp';
import farawlaCashier640 from './assets/images/farawla/cashier-640.webp';
import farawlaCashier1280 from './assets/images/farawla/cashier-1280.webp';
import zdHome412 from './assets/images/zd-delivery/home-412.webp';
import zdRestaurant412 from './assets/images/zd-delivery/restaurant-412.webp';

export const CAR_INSPECTION_SHOTS = [
  {
    id: 'body',
    src: body1440,
    srcSet: `${body480} 480w, ${body720} 720w, ${body1440} 1440w`,
    cardSrc: cardBody720,
    cardSrcSet: `${cardBody480} 480w, ${cardBody720} 720w`,
    label: { ar: 'مخطط الهيكل', en: 'Body Diagram' },
    caption: {
      ar: 'مخطط تفاعلي لهيكل السيارة لتحديد حالة الطلاء وكل قطعة بنقرة واحدة',
      en: 'Interactive vehicle body diagram to record each panel paint and condition in one tap'
    }
  },
  {
    id: 'dyno',
    src: dyno1440,
    srcSet: `${dyno480} 480w, ${dyno720} 720w, ${dyno1440} 1440w`,
    cardSrc: cardDyno720,
    cardSrcSet: `${cardDyno480} 480w, ${cardDyno720} 720w`,
    label: { ar: 'قوة المحرك', en: 'Dyno Gauge' },
    caption: {
      ar: 'مقارنة قوة المحرك المقاسة بالقوة الأصلية من المصنع',
      en: 'Measured engine horsepower compared directly against factory spec'
    }
  },
  {
    id: 'templates',
    src: templates1440,
    srcSet: `${templates480} 480w, ${templates720} 720w, ${templates1440} 1440w`,
    cardSrc: cardTemplates720,
    cardSrcSet: `${cardTemplates480} 480w, ${cardTemplates720} 720w`,
    label: { ar: 'منشئ القوالب', en: 'Templates Builder' },
    caption: {
      ar: 'أداة مرنة لتخصيص باقات وبنود الفحص حسب احتياج كل مركز',
      en: 'Flexible builder to customize inspection packages and checkpoints per center'
    }
  }
];

export const SITE_DATA = {
  studio: {
    brand: 'Aalij.dev',
    name: { en: 'Hussien Ghazal', ar: 'حسين غزال' },
    brandAr: 'عالِج ديف',
    role: { en: 'Software Developer', ar: 'مطوّر برمجيات' },
    email: 'info@aalij.dev',
    whatsappUrl: 'https://wa.me/963939451386',
    linkedinUrl: 'https://www.linkedin.com/in/hussien-ghazal/',
    githubUrl: 'https://github.com/HussienGhazal',
    stackLine: 'Flutter · Go · Laravel · React · TypeScript · Docker',
    groupedStack: {
      en: [
        { label: 'Mobile', items: 'Flutter · Dart · BLoC/Cubit · Riverpod · SQLite/Drift' },
        { label: 'Backend & Web', items: 'Go (Gin/GORM) · Laravel/PHP · React · Next.js · TypeScript · Tailwind' },
        { label: 'Data, Infra & AI', items: 'PostgreSQL · MySQL · Redis · Docker · CI/CD · Nginx · AI Workflows' }
      ],
      ar: [
        { label: 'الجوال', items: 'Flutter · Dart · BLoC/Cubit · Riverpod · SQLite/Drift' },
        { label: 'الويب والخوادم', items: 'Go (Gin/GORM) · Laravel/PHP · React · Next.js · TypeScript · Tailwind' },
        { label: 'البيانات والتشغيل', items: 'PostgreSQL · MySQL · Redis · Docker · CI/CD · Nginx · AI Workflows' }
      ]
    }
  },

  i18n: {
    en: {
      metaTitle: 'Hussien Ghazal — Software Developer | Aalij.dev',
      metaDescription: 'Portfolio of Hussien Ghazal (Aalij.dev) — Software Developer building offline-first Flutter apps, Go and Laravel backends, React dashboards, and Docker workflows.',
      nav: {
        work: 'Work',
        experience: 'Experience',
        contact: 'Contact',
        command: 'Commands',
        switchLang: 'العربية',
        switchHref: '/ar/',
        themeLight: 'Light mode',
        themeDark: 'Dark mode',
        menu: 'Menu',
        close: 'Close'
      },
      hero: {
        eyebrow: 'Software Developer · Remote (UTC+3) · Hama, Syria',
        title: 'Hussien Ghazal',
        valueProp: 'Building end-to-end mobile and web applications focused on offline-first reliability, clean APIs, and practical workflows.',
        ctaPrimary: 'Explore Work',
        ctaSecondary: 'GitHub',
        copyEmail: 'Copy Email',
        copied: 'Copied',
        whatsapp: 'WhatsApp',
        cmdHint: 'for commands',
        quickTitle: 'Inspect Live Proof',
        quickSub: 'Code, architecture & UI'
      },
      work: {
        eyebrow: 'Selected Engineering Work',
        title: 'Explore the stack—live.',
        subtitle: 'Four focused case stations with interactive demos, real UI screens, and clear architectural tradeoffs.',
        constraintLabel: 'Key constraint',
        openDetails: 'Case details',
        viewRepo: 'View repo',
        archiveTitle: 'More shipped systems (high-level NDA-safe summaries)',
        expand: 'Details'
      },
      playground: {
        title: 'Interactive Offline-Sync Queue',
        subtitle: 'Cut the connection, queue local writes, then reconnect to flush idempotently to Go 1.22.',
        goOffline: 'Go Offline',
        reconnect: 'Reconnect & Sync',
        queueWrite: 'Queue Write',
        reset: 'Reset',
        statusOnline: 'Online · Go API reachable',
        statusOffline: 'Offline · Saving to SQLite',
        statusSyncing: 'Flushing outbox…',
        localOutbox: 'SQLite Outbox',
        serverLabel: 'Go 1.22 API',
        emptyOutbox: 'Queue is clear. Toggle Offline and add writes.',
        emptyServer: 'Waiting for flushed operations…',
        pending: 'Queued',
        synced: 'Synced',
        sending: 'Syncing'
      },
      printRouter: {
        title: 'Hybrid Print Routing Simulator',
        subtitle: 'Switch deployment mode to inspect the real network boundary and fallback.',
        lanBtn: 'LAN / On-Prem Server',
        cloudBtn: 'Cloud Deployment',
        activePath: 'Active path',
        caveat: 'Server TCP 9100 / Spooler / CUPS run strictly on LAN/On-Prem—never cloud-to-local.'
      },
      aiWorkflow: {
        title: 'Conceptual Workflow — Pre-Production',
        note: 'Currently running in staging / in progress. Not deployed to customer production yet.'
      },
      experience: {
        eyebrow: 'Experience & Education',
        title: 'Where I have built and shipped.',
        tenure: 'Shipping production mobile and web applications since Dec 2023 (~2–2.5 years full-time equivalent across independent delivery and contract work).',
        eduLabel: 'Education',
        communityLabel: 'Community',
        stackLabel: 'Technical Stack'
      },
      contact: {
        eyebrow: 'Contact',
        title: 'Let us talk about a role or scoped project.',
        subtitle: 'Open to remote full-time opportunities, regional teams, and well-scoped contract work (UTC+3).',
        copyEmail: 'Copy Email',
        copied: 'Email copied',
        openMail: 'Open Email App',
        whatsapp: 'WhatsApp',
        openWhatsappDraft: 'Send via WhatsApp',
        whatsappDefaultMsg: 'Hi Hussien, I am reaching out via Aalij.dev regarding a project.',
        draftSummary: 'Draft a quick message',
        draftName: 'Your name',
        draftNamePh: 'Alex Carter',
        draftNote: 'Short note',
        draftNotePh: 'Role or project summary...',
        copyDraft: 'Copy message & email',
        draftCopied: 'Message copied — send to',
        draftHint: 'Opens your default email client or copies text directly (no hidden form backend).'
      },
      modal: {
        close: 'Close',
        challenge: 'Problem',
        constraint: 'Tradeoff & Constraint',
        solution: 'Approach',
        outcome: 'Outcome',
        prev: 'Previous',
        next: 'Next'
      },
      cmd: {
        title: 'Quick Commands',
        placeholder: 'Jump to section, project, or action…',
        empty: 'No matching commands.',
        hint: '↑↓ navigate · Enter run · Esc close',
        groups: {
          navigate: 'Navigate',
          projects: 'Projects',
          actions: 'Actions'
        }
      },
      footer: {
        rights: '© {year} Hussien Ghazal · Aalij.dev',
        note: 'Software Developer · Remote (UTC+3)'
      }
    },

    ar: {
      metaTitle: 'حسين غزال — مطوّر برمجيات | Aalij.dev',
      metaDescription: 'الموقع الشخصي لحسين غزال (Aalij.dev) — مطوّر برمجيات أبني تطبيقات Flutter التي تعمل دون اتصال، وخوادم Go وLaravel، وواجهات React، وبيئات Docker.',
      nav: {
        work: 'الأعمال',
        experience: 'الخبرة',
        contact: 'التواصل',
        command: 'أوامر',
        switchLang: 'English',
        switchHref: '/',
        themeLight: 'الوضع النهاري',
        themeDark: 'الوضع الليلي',
        menu: 'القائمة',
        close: 'إغلاق'
      },
      hero: {
        eyebrow: 'مطوّر برمجيات · عمل عن بُعد (UTC+3) · حماة، سوريا',
        title: 'حسين غزال',
        valueProp: 'أبني تطبيقات جوال وويب متكاملة تركز على العمل دون اتصال، وواجهات برمجية واضحة، ومسارات عمل عملية.',
        ctaPrimary: 'استعراض الأعمال',
        ctaSecondary: 'GitHub',
        copyEmail: 'نسخ البريد',
        copied: 'تم النسخ',
        whatsapp: 'واتساب',
        cmdHint: 'لقائمة الأوامر',
        quickTitle: 'معاينة سريعة',
        quickSub: 'شيفرة، معمارية وواجهات'
      },
      work: {
        eyebrow: 'أعمال مختارة',
        title: 'مرّر بين المشاريع… وجرّبها حيّاً.',
        subtitle: 'أربع محطات مركّزة مع محاكاة تفاعلية، ولقطات واجهة حقيقية، وقيود هندسية واضحة.',
        constraintLabel: 'القيد الأساسي',
        openDetails: 'التفاصيل',
        viewRepo: 'المستودع',
        archiveTitle: 'أنظمة إضافية منفّذة (ملخصات عالية المستوى تحفظ الخصوصية)',
        expand: 'عرض'
      },
      playground: {
        title: 'محاكاة حيّة لطابور المزامنة',
        subtitle: 'اقطع الاتصال، أضف عمليات محلية، ثم أعد الاتصال لمشاهدتها تُزامَن إلى خادم Go 1.22.',
        goOffline: 'قطع الاتصال',
        reconnect: 'إعادة الاتصال والمزامنة',
        queueWrite: 'إضافة عملية',
        reset: 'إعادة ضبط',
        statusOnline: 'متصل · خادم Go جاهز',
        statusOffline: 'دون اتصال · الحفظ في SQLite',
        statusSyncing: 'جارٍ مزامنة الطابور…',
        localOutbox: 'طابور SQLite المحلي',
        serverLabel: 'خادم Go 1.22',
        emptyOutbox: 'الطابور فارغ. اقطع الاتصال ثم أضف عمليات.',
        emptyServer: 'بانتظار وصول العمليات المزامَنة…',
        pending: 'بانتظار الإرسال',
        synced: 'تمت المزامنة',
        sending: 'قيد الإرسال'
      },
      printRouter: {
        title: 'محاكاة مسارات الطباعة الهجينة',
        subtitle: 'بدّل بيئة التشغيل لمشاهدة المسار الفعلي والبديل السحابي.',
        lanBtn: 'خادم محلي LAN / On-Prem',
        cloudBtn: 'نشر سحابي Cloud',
        activePath: 'المسار الفعّال',
        caveat: 'الطباعة عبر TCP 9100 أو Spooler أو CUPS تعمل محلياً (LAN/On-Prem) فقط، وليس من السحابة إلى طابعة المستخدم.'
      },
      aiWorkflow: {
        title: 'مسار مفاهيمي — ما قبل الإنتاج',
        note: 'المشروع حالياً في بيئة تجريبية (Staging / قيد التطوير) ولم يُطلق بعد لعملاء الإنتاج.'
      },
      experience: {
        eyebrow: 'الخبرة والتعليم',
        title: 'المسيرة المهنية والمكدّس التقني.',
        tenure: 'تطوير وإطلاق تطبيقات جوال وويب منذ ديسمبر 2023 (نحو سنتين إلى سنتين ونصف خبرة مكافئة للدوام الكامل عبر العمل المستقل وعقود الفرق).',
        eduLabel: 'التعليم',
        communityLabel: 'العمل المجتمعي',
        stackLabel: 'التقنيات الأساسية'
      },
      contact: {
        eyebrow: 'التواصل',
        title: 'تواصل مباشر لفرص العمل أو المشاريع.',
        subtitle: 'متاح لفرص العمل عن بُعد، والفرق الإقليمية، والمشاريع المحدّدة النطاق (UTC+3).',
        copyEmail: 'نسخ البريد الإلكتروني',
        copied: 'تم نسخ البريد',
        openMail: 'فتح تطبيق البريد',
        whatsapp: 'تواصل عبر واتساب',
        openWhatsappDraft: 'إرسال عبر واتساب',
        whatsappDefaultMsg: 'مرحباً حسين، أتواصل معك عبر Aalij.dev بخصوص مشروع.',
        draftSummary: 'كتابة مسوّدة رسالة سريعة',
        draftName: 'الاسم',
        draftNamePh: 'محمد الأحمد',
        draftNote: 'ملاحظة مختصرة',
        draftNotePh: 'ملخص الدور أو المشروع...',
        copyDraft: 'نسخ الرسالة والبريد',
        draftCopied: 'تم نسخ الرسالة — أرسلها إلى',
        draftHint: 'يفتح تطبيق البريد الافتراضي أو ينسخ النص مباشرة دون خادم نموذج مخفي.'
      },
      modal: {
        close: 'إغلاق',
        challenge: 'المشكلة',
        constraint: 'القيد والمقايضة',
        solution: 'طريقة التنفيذ',
        outcome: 'النتيجة',
        prev: 'السابق',
        next: 'التالي'
      },
      cmd: {
        title: 'الأوامر السريعة',
        placeholder: 'انتقل إلى قسم أو مشروع أو إجراء…',
        empty: 'لا توجد أوامر مطابقة.',
        hint: '↑↓ للتنقل · Enter للتنفيذ · Esc للإغلاق',
        groups: {
          navigate: 'التنقّل',
          projects: 'المشاريع',
          actions: 'إجراءات'
        }
      },
      footer: {
        rights: '© {year} حسين غزال · Aalij.dev',
        note: 'مطوّر برمجيات · عمل عن بُعد (UTC+3)'
      }
    }
  },

  featuredProjects: [
    {
      id: 'offline-first-sync-kit',
      num: '01',
      shortTab: { en: 'Sync Kit', ar: 'المزامنة' },
      sceneType: 'offline-playground',
      repoUrl: 'https://github.com/HussienGhazal/offline-first-sync-kit',
      badge: { en: 'Open Source · MIT', ar: 'مفتوح المصدر · MIT' },
      isStaging: false,
      title: {
        en: 'offline-first-sync-kit',
        ar: 'offline-first-sync-kit'
      },
      shortTag: {
        en: 'Go 1.22 + Pure Dart + Flutter BLoC/Cubit',
        ar: 'Go 1.22 + Pure Dart + Flutter BLoC/Cubit'
      },
      outcome: {
        en: 'Built an idempotent offline sync starter decoupling a Pure Dart outbox engine from Flutter widgets and a Go 1.22 API.',
        ar: 'طوّرتُ قالباً مفتوح المصدر يفصل نواة طابور المزامنة بـ Pure Dart عن واجهة Flutter وخادم Go 1.22.'
      },
      constraint: {
        en: 'Duplicate retries on flaky networks require idempotency keys and predictable replay order.',
        ar: 'إعادة المحاولة عند ضعف الشبكة تتطلّب مفاتيح Idempotency وترتيباً ثابتاً للمزامنة.'
      },
      solution: {
        en: 'Separated pure sync state/outbox contracts from UI state via BLoC/Cubit, paired with Docker and GitHub Actions CI.',
        ar: 'فصلتُ منطق التخزين وإعادة الإرسال عن الواجهة عبر BLoC/Cubit مع حاويات Docker وفحوصات CI.'
      },
      impact: {
        en: 'Public, runnable reference repository showing clean architecture, tests, and container setup.',
        ar: 'مرجع عام قابل للتشغيل يوضّح البنية النظيفة والاختبارات وإعداد Docker.'
      },
      stack: ['Go 1.22', 'Pure Dart', 'Flutter BLoC', 'Docker', 'CI']
    },
    {
      id: 'laravel-print-fallback',
      num: '02',
      shortTab: { en: 'Print Route', ar: 'الطباعة' },
      sceneType: 'print-router',
      repoUrl: 'https://github.com/HussienGhazal/laravel-print-fallback',
      badge: { en: 'Open Source · MIT', ar: 'مفتوح المصدر · MIT' },
      isStaging: false,
      title: {
        en: 'laravel-print-fallback',
        ar: 'laravel-print-fallback'
      },
      shortTag: {
        en: 'Hybrid LAN & Browser Print Routing',
        ar: 'توجيه طباعة هجين للشبكة المحلية والمتصفح'
      },
      outcome: {
        en: 'Engineered layered PHP/Laravel PDF print routing with automatic client-side iframe fallback for cloud deployments.',
        ar: 'بنيتُ آلية طباعة PDF متعددة الطبقات في PHP/Laravel مع بديل تلقائي عبر المتصفح في النشر السحابي.'
      },
      constraint: {
        en: 'RAW TCP 9100 (@PJL, PDF Direct/PostScript, 5s timeout) and Spooler/CUPS (15s) work LAN/On-Prem only—never cloud-to-local.',
        ar: 'بروتوكولا TCP 9100 (@PJL, مهلة 5 ثوانٍ، يتطلّب PDF Direct) و Spooler/CUPS (15 ثانية) يعملان محلياً LAN فقط.'
      },
      solution: {
        en: 'Routed cloud jobs to a hidden same-origin iframe using Blob objectUrl with DOM cleanup and URL.revokeObjectURL; verified with PHPUnit & Node tests.',
        ar: 'تحويل مهام السحابة إلى hidden same-origin iframe عبر Blob objectUrl مع تنظيف DOM و URL.revokeObjectURL، مدعوماً باختبارات PHPUnit و Node.'
      },
      impact: {
        en: 'Clear, tested open-source pattern stating web-to-printer limits upfront with zero false promises.',
        ar: 'نموذج مفتوح المصدر يوثّق حدود الطباعة من الويب بوضوح مع اختبارات مؤتمتة.'
      },
      stack: ['PHP', 'Laravel', 'TCP 9100', 'PHPUnit', 'CI']
    },
    {
      id: 'car-inspection',
      num: '03',
      shortTab: { en: 'Car UI', ar: 'الفحص' },
      sceneType: 'car-gallery',
      repoUrl: null,
      badge: { en: 'Aalij.dev · Web UI', ar: 'Aalij.dev · واجهة ويب' },
      isStaging: false,
      title: {
        en: 'Car Inspection Web Platform',
        ar: 'منصة الفحص الذكي للسيارات'
      },
      shortTag: {
        en: 'Interactive Body Diagram, Dyno & PDF Reports',
        ar: 'مخطط هيكل تفاعلي وعداد محرك وتقارير PDF'
      },
      outcome: {
        en: 'Replaced paper inspection checklists with an interactive body diagram, dyno output comparison, custom templates, and PDF export.',
        ar: 'استبدلتُ نماذج الفحص الورقية بمخطط تفاعلي للهيكل ومقارنة قوة المحرك وقوالب مرنة وتقرير PDF.'
      },
      constraint: {
        en: 'Over 126 checkpoints needed fast touch entry and clean printable formatting without retyping.',
        ar: 'تجاوز عدد بنود الفحص 126 بنداً مع حاجة لإدخال سريع وتنسيق طباعة واضح دون إعادة كتابة.'
      },
      solution: {
        en: 'Built clickable vehicle panels, factory-vs-measured dyno gauge, configurable template builder, and searchable report archive.',
        ar: 'طوّرتُ أجزاء سيارة قابلة للنقر، ومقياس مقارنة قوة المحرك، وأداة لبناء القوالب، وأرشيف تقارير.'
      },
      impact: {
        en: 'Structured digital inspection workflow with instant report retrieval and consistent layout.',
        ar: 'تنظيم رقمي كامل لعملية الفحص مع أرشيف واضح يسهل الرجوع إليه.'
      },
      stack: ['React', 'Laravel', 'MySQL', 'PDF'],
      screenshots: CAR_INSPECTION_SHOTS
    },
    {
      id: 'chatwoot-gemini',
      num: '04',
      shortTab: { en: 'AI Flow', ar: 'الذكاء' },
      sceneType: 'ai-workflow',
      repoUrl: null,
      badge: { en: 'Staging · In Progress', ar: 'بيئة تجريبية · قيد التطوير' },
      isStaging: true,
      title: {
        en: 'Chatwoot + Gemini 2.5 AI Assistant',
        ar: 'مساعد Chatwoot + Gemini 2.5 (تجريبي)'
      },
      shortTag: {
        en: 'AI Workflow Automation (Pre-Production)',
        ar: 'أتمتة مسارات عمل بالذكاء الاصطناعي'
      },
      outcome: {
        en: 'Prototyped an AI workflow connecting Chatwoot webhooks to Gemini 2.5 routing with structured human handoff.',
        ar: 'بنيتُ نموذجاً تجريبياً يربط أحداث Chatwoot بنموذج Gemini 2.5 مع مسار تحويل واضح للموظف البشري.'
      },
      constraint: {
        en: 'Staging / in progress only — not deployed to customer production yet; unverified edge cases route to humans.',
        ar: 'نسخة تجريبية قيد التطوير وليست في بيئة الإنتاج بعد؛ الحالات غير الواضحة تُحوّل للفريق البشري.'
      },
      solution: {
        en: 'High-level webhook router separating automated draft/triage steps from explicit human escalation queues.',
        ar: 'موجه أحداث يفصل بين خطوات الفرز الأولي والمسودات وبين مسار التصعيد للموظف المختص.'
      },
      impact: {
        en: 'Active pre-production testbed validating prompt guardrails and handoff ergonomics.',
        ar: 'بيئة اختبار نشطة للتحقق من ضوابط الردود وسلاسة التسليم البشري.'
      },
      stack: ['AI Workflows', 'Chatwoot', 'Gemini 2.5', 'Webhooks', 'Docker']
    }
  ],

  archiveProjects: [
    {
      id: 'farawla-pos',
      title: { en: 'Farawla POS', ar: 'Farawla POS' },
      type: { en: 'Offline-First Cashier', ar: 'كاشير يعمل دون اتصال' },
      badge: { en: 'Aalij.dev · Flutter POS', ar: 'Aalij.dev · نقطة بيع Flutter' },
      isStaging: false,
      repoUrl: null,
      summary: {
        en: 'Touch-friendly Arabic cashier persisting orders locally in SQLite with thermal printing and automatic sync on reconnect.',
        ar: 'واجهة كاشير عربية باللمس تحفظ المبيعات محلياً في SQLite مع طباعة حرارية ومزامنة تلقائية.'
      },
      outcome: {
        en: 'Built an offline-first Arabic point-of-sale app storing catalog, orders, and payments locally in SQLite/Drift with role-based screens.',
        ar: 'طوّرتُ تطبيق نقاط بيع عربي يعمل دون اتصال ويحفظ الأصناف والطلبات والمدفوعات محلياً عبر SQLite/Drift مع واجهات بحسب الصلاحية.'
      },
      constraint: {
        en: 'POS counters need uninterrupted checkout during network drops; UI capture below runs on Flutter Web with seeded demo data (zero client records).',
        ar: 'تتطلّب نقاط البيع استمرارية العمل عند انقطاع الشبكة؛ اللقطة المعروضة مأخوذة من نسخة الويب ببيانات تجريبية وهمية فقط.'
      },
      solution: {
        en: 'Separated local Drift persistence, BLoC cart state, and Bluetooth/PDF receipt printing across cashier, kitchen queue, and product views.',
        ar: 'فصلتُ طبقة التخزين المحلي (Drift) وحالة السلة (BLoC) عن الطباعة الحرارية وPDF عبر شاشات الكاشير والمطبخ وإدارة المنتجات.'
      },
      impact: {
        en: 'Fast RTL touch workflow supporting offline order queuing, cash/card splits, and clear receipt calculation.',
        ar: 'تجربة لمس عربية واضحة تدعم تسجيل الطلبات دون اتصال وحساب الباقي وتجهيز الإيصالات.'
      },
      stack: ['Flutter', 'Dart', 'SQLite'],
      screenshots: [
        {
          id: 'cashier',
          src: farawlaCashier1280,
          srcSet: `${farawlaCashier640} 640w, ${farawlaCashier1280} 1280w`,
          width: 1280,
          height: 800,
          orientation: 'landscape',
          label: { ar: 'شاشة الكاشير', en: 'Cashier Screen' },
          caption: {
            ar: 'شاشة الكاشير العربية مع سلة طلبات تجريبية وتصنيفات الأصناف (بيانات وهمية للعرض)',
            en: 'Arabic cashier interface with active demo order cart and category filters (synthetic demo data)'
          }
        }
      ]
    },
    {
      id: 'zd-delivery',
      title: { en: 'ZD Delivery System', ar: 'ZD Delivery System' },
      type: { en: 'Multi-App Delivery Workflow', ar: 'منظومة طلبات وتوصيل' },
      badge: { en: 'Aalij.dev · Flutter Delivery', ar: 'Aalij.dev · منظومة توصيل Flutter' },
      isStaging: false,
      repoUrl: null,
      summary: {
        en: 'Customer app, driver dispatch app, and merchant dashboard with map pinning, distance pricing, and push notifications.',
        ar: 'تطبيق للعملاء وآخر للسائقين ولوحة متاجر مع تحديد الموقع وحساب المسافة وإشعارات فورية.'
      },
      outcome: {
        en: 'Built shared Flutter/Dart packages powering the customer ordering app and driver app, connected to a Laravel API and real-time order updates.',
        ar: 'بنيتُ حزمة Flutter/Dart مشتركة تغذّي تطبيق الزبائن وتطبيق السائقين مع ربط بواجهة Laravel وتحديثات فورية لحالة الطلب.'
      },
      constraint: {
        en: 'Captured against a local synthetic mock API using gradient placeholders instead of live merchant photos or customer data.',
        ar: 'اللقطات مأخوذة مقابل خادم محاكاة محلي ببيانات وتدرّجات لونية تجريبية دون أي بيانات عملاء أو متاجر حقيقية.'
      },
      solution: {
        en: 'Structured Riverpod state, active order tracking banner, custom errands flow, restaurant menus with item options, and OpenStreetMap pinning.',
        ar: 'نظّمتُ الحالة عبر Riverpod مع شريط تتبّع الطلب النشط، ومسار الطلبات الحرّة، وقوائم المطاعم بالخيارات الإضافية، وتحديد الموقع على الخريطة.'
      },
      impact: {
        en: 'Unified mobile delivery workflow sharing network, auth, and domain models across customer and driver apps.',
        ar: 'مسار توصيل متكامل يتشارك طبقة الشبكة والمصادقة ونماذج البيانات بين تطبيقي الزبائن والسائقين.'
      },
      stack: ['Flutter', 'Laravel', 'Maps'],
      screenshots: [
        {
          id: 'home',
          src: zdHome412,
          srcSet: `${zdHome412} 412w`,
          width: 412,
          height: 915,
          orientation: 'portrait',
          label: { ar: 'الرئيسية وتتبع الطلب', en: 'Home & Live Order' },
          caption: {
            ar: 'الشاشة الرئيسية: تتبّع الطلب النشط، الطلبات الحرّة، وتصنيفات المطاعم (بيانات محاكاة تجريبية)',
            en: 'Customer home screen: active order tracking banner, custom errands, and restaurant feed (mock demo data)'
          }
        },
        {
          id: 'restaurant',
          src: zdRestaurant412,
          srcSet: `${zdRestaurant412} 412w`,
          width: 412,
          height: 915,
          orientation: 'portrait',
          label: { ar: 'قائمة المطعم', en: 'Restaurant Menu' },
          caption: {
            ar: 'صفحة المطعم واستعراض الأقسام والأصناف مع أزرار الإضافة السريعة (بيانات محاكاة تجريبية)',
            en: 'Restaurant menu view with category tabs, item pricing, and quick add controls (mock demo data)'
          }
        }
      ]
    },
    {
      id: 'exchanger-pro',
      title: { en: 'Exchanger Pro', ar: 'Exchanger Pro' },
      type: { en: 'Currency Exchange App', ar: 'تطبيق صرافة وتحويلات' },
      summary: {
        en: 'Mobile exchange app with direct receipt sharing, live WebSocket rate updates, and biometric login.',
        ar: 'تطبيق صرافة يدعم مشاركة الإيصال مباشرة وتحديث الأسعار لحظياً والدخول بالبصمة.'
      },
      stack: ['Flutter', 'Go', 'WebSockets']
    }
  ],

  experience: [
    {
      role: { en: 'Software Developer', ar: 'مطوّر برمجيات' },
      company: 'Aalij.dev',
      mode: { en: 'Independent / Freelance', ar: 'عمل مستقل' },
      dates: { en: 'Dec 2023 – Present', ar: 'ديسمبر 2023 – الحالي' },
      bullets: {
        en: [
          'Built end-to-end mobile, web, and offline-first POS applications using Flutter, Go, Laravel, React, and Docker.',
          'Designed REST APIs, management dashboards, and repeatable Docker/Nginx CI/CD deployments.'
        ],
        ar: [
          'بناء تطبيقات جوال وويب وأنظمة نقاط بيع تعمل دون اتصال باستخدام Flutter وGo وLaravel وReact وDocker.',
          'تصميم واجهات REST API ولوحات إدارة وتجهيز النشر الآلي عبر Docker وNginx وCI/CD.'
        ]
      }
    },
    {
      role: { en: 'Software Developer', ar: 'مطوّر برمجيات' },
      company: 'Codek',
      mode: null,
      dates: { en: 'May 2025 – Apr 2026', ar: 'مايو 2025 – أبريل 2026' },
      bullets: {
        en: [
          'Built confidential client mobile and web products using Flutter/Dart and Laravel.',
          'Implemented mobile state management, REST API integrations, and production fixes across releases.'
        ],
        ar: [
          'بناء تطبيقات جوال وويب خاصة لعملاء الشركة باستخدام Flutter/Dart وLaravel.',
          'تنفيذ إدارة الحالة وتكاملات REST API وإصلاحات الإنتاج عبر الإصدارات.'
        ]
      }
    },
    {
      role: { en: 'Information Technology Support Specialist', ar: 'أخصائي دعم تقني' },
      company: 'Invest Hub',
      mode: { en: 'Full-time · On-site, Oman', ar: 'دوام كامل · سلطنة عُمان' },
      dates: { en: 'Dec 2023 – Dec 2024', ar: 'ديسمبر 2023 – ديسمبر 2024' },
      bullets: {
        en: [
          'Supported office workstations, networking, user accounts, and day-to-day operational IT troubleshooting.'
        ],
        ar: [
          'دعم أجهزة العمل والشبكات وحسابات المستخدمين وحل المشكلات التقنية اليومية.'
        ]
      }
    }
  ],

  education: [
    {
      degree: { en: "Bachelor's Degree, Information Technology (BAIT)", ar: 'بكالوريوس تقانة المعلومات (BAIT)' },
      school: { en: 'Syrian Virtual University', ar: 'الجامعة الافتراضية السورية' },
      dates: '2024 – Present'
    },
    {
      degree: { en: 'Technical Diploma, Software Engineering', ar: 'الدبلوم التقني في هندسة البرمجيات' },
      school: { en: 'Technical Institute of Computer - Hama University', ar: 'المعهد التقني للحاسوب - جامعة حماة' },
      dates: '2021 – 2023'
    }
  ],

  community: {
    role: { en: 'Volunteer', ar: 'متطوّع' },
    org: { en: 'Syrian AI Community (SAIC)', ar: 'مجتمع الذكاء الاصطناعي السوري (SAIC)' },
    dates: 'Dec 2026 – Present'
  }
};
