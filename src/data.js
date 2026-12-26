// Bilingual editorial content & authorized projects for Aalij.dev (Hussien Ghazal)

export const BRAND_DATA = {
  studio: {
    name: {
      ar: "عالِج ديف",
      en: "Aalij.dev"
    },
    owner: {
      ar: "حسين غزال — مطوّر برمجيات",
      en: "Hussien Ghazal — Software Developer"
    },
    subtitle: {
      ar: "تطوير تطبيقات الجوال والويب",
      en: "End-to-End Mobile & Web Development"
    },
    brandDomain: "aalij.dev",
    email: "info@aalij.dev",
    linkedinUrl: "https://www.linkedin.com/in/hussien-ghazal/",
    githubUrl: "https://github.com/HussienGhazal",
    location: {
      ar: "حماة، سوريا — أعمل عن بُعد مع العملاء والفرق محلياً وإقليمياً وعالمياً",
      en: "Hama, Syria — Working remotely with clients and teams locally, regionally, and globally"
    },
    stack: ["Flutter", "Go", "Laravel", "React", "TypeScript", "PostgreSQL", "Docker", "CI/CD"]
  },

  i18n: {
    ar: {
      metaTitle: "Aalij.dev | حسين غزال — مطوّر برمجيات (Flutter, Go, Laravel, React)",
      nav: {
        philosophy: "منهجية العمل",
        projects: "الأعمال المختارة",
        services: "الخدمات",
        contact: "تواصل معي",
        cta: "تواصل معي",
        themeLight: "الوضع النهاري",
        themeDark: "الوضع الليلي"
      },
      hero: {
        kicker: "حسين غزال • مطوّر برمجيات • Aalij.dev",
        title_line: "أكتشف أصل المشكلة في عملك… وأبني لها الحل البرمجي الأبسط والأوضح.",
        subtitle:
          "أنا حسين غزال، مطوّر برمجيات أعمل على تطوير تطبيقات الجوال والويب من البداية حتى الإطلاق، باستخدام تقنيات: Flutter، Go، Laravel، React و Docker. أفهم سير العمل اليومي أولاً، ثم أصمّم حلاً عملياً يقلّل الأخطاء اليدوية والتكرار.",
        cta_primary: "شاركني المشكلة",
        cta_secondary: "تصفّح الأعمال المختارة",
        stack_label: "التقنيات الأساسية:",
        lens: {
          header: "كيف أعالج مشاكل العمل اليومية؟",
          sub: "اختر حالة شائعة لتشاهد كيف أحلّلها:",
          symptom_label: "المشكلة الظاهرة",
          diagnosis_label: "السبب الحقيقي",
          cure_label: "الحل المقترح",
          cases: [
            {
              id: "fragmented",
              tab: "تشتّت الفروع",
              symptom: "كل فرع يسجّل حساباته في ملف أو دفتر منفصل، فتتعارض الأرقام ويتأخر اكتشاف الأخطاء.",
              diagnosis: "المشكلة ليست تقصيراً من الموظفين، بل غياب مصدر بيانات موحّد يفصل حساب كل فرع ويمنع التعديل المتضارب.",
              cure: "بناء نظام ويب موحّد بصلاحيات واضحة ومساحة بيانات معزولة لكل فرع مع مزامنة فورية.",
              outcome: "بيانات دقيقة ومحدّثة لحظياً لجميع الفروع"
            },
            {
              id: "offline",
              tab: "انقطاع الإنترنت",
              symptom: "ينقطع الاتصال وقت الذروة، فيتوقّف نظام البيع عن إصدار الفواتير وتتراكم الانتظارات.",
              diagnosis: "يعتمد البرنامج التقليدي على استجابة الخادم في كل عملية، بدلاً من الحفظ المحلي أولاً والمزامنة لاحقاً.",
              cure: "نظام نقاط بيع يعمل محلياً دون اتصال بالإنترنت، ويحفظ العمليات ثم يزامنها تلقائياً عند عودة الشبكة.",
              outcome: "استمرارية البيع والطباعة بغضّ النظر عن حالة الاتصال"
            },
            {
              id: "manual",
              tab: "فوضى الطلبات",
              symptom: "تصل الطلبات عبر رسائل وملاحظات متفرقة، فتتأخر المعالجة وتضيع العناوين والتفاصيل.",
              diagnosis: "غياب مسار رقمي واحد يربط العميل بلوحة الإدارة والتنفيذ والتوصيل.",
              cure: "ربط تطبيق العميل وتطبيق المندوب ولوحة المتجر ضمن تدفّق عمل واحد وإشعارات فورية.",
              outcome: "معالجة أوضح للطلبات وتتبّع أدق لحالتها"
            }
          ]
        },
        manifesto: {
          quote:
            "البرنامج الجيد يخفّف العبء اليومي ولا يضيف تعقيداً جديداً. أبدأ بفهم المشكلة الحقيقية، ثم أختار أبسط بنية برمجية تحلّها بثبات.",
          tag: "منهجية Aalij.dev"
        },
        pillars: [
          { value: "Flutter & Go", label: "تطبيقات جوال وخوادم سريعة ومستقرة", isMono: true },
          { value: "Laravel & React", label: "أنظمة ويب ولوحات إدارة واضحة", isMono: true },
          { value: "عن بُعد", label: "تعاون مباشر مع عملاء وفرق حول العالم", isMono: false },
          { value: "مفتوح المصدر", label: "مكتبات ونماذج معمارية منشورة على GitHub", isMono: false }
        ]
      },
      philosophy: {
        badge: "كيف أعمل معك؟",
        title: "فهم واضح للمشكلة قبل كتابة أول سطر برمجي.",
        subtitle:
          "بدلاً من حلول جاهزة تفرض طريقة عمل غير مناسبة، أعمل معك مباشرة على تصميم نظام واضح يلائم واقع فريقك، مع تحديثات متدرّجة يمكنك اختبارها في كل مرحلة.",
        stages: [
          {
            number: "01",
            title: "الاستماع وفهم سير العمل",
            desc: "نراجع خطوات العمل اليومية بدقة لرصد نقاط البطء والأخطاء المتكررة التي تستهلك الوقت."
          },
          {
            number: "02",
            title: "تحديد النطاق والخطة",
            desc: "أوثّق السبب الحقيقي، المزايا الأساسية، البنية المقترحة، والجدول الزمني بوضوح قبل التنفيذ."
          },
          {
            number: "03",
            title: "بناء متدرّج وتجربة فعلية",
            desc: "تصل إليك نسخ تجريبية دورية لاختبارها على سيناريوهات حقيقية وتثبيت التفاصيل مبكراً."
          },
          {
            number: "04",
            title: "إطلاق آمن وتوثيق واضح",
            desc: "تشغيل النظام مع حاويات Docker ونسخ احتياطي آلي وتوثيق يسهّل التشغيل والصيانة."
          }
        ],
        comparison: {
          tag: "الفرق في طريقة التشغيل",
          title: "البرامج المحصورة بجهاز واحد مقابل الأنظمة السحابية الحديثة",
          subtitle:
            "عند الحاجة لإدارة أكثر من موقع أو متابعة التقارير عن بُعد، يوفّر النظام السحابي مرونة وأماناً لا تحققه البرامج المعزولة على جهاز وحيد.",
          legacy_title: "البرامج التقليدية المعزولة",
          legacy_items: [
            "ترتبط بجهاز واحد، وتعطّله يوقف العمل ويعرّض البيانات للخطر.",
            "يصعب متابعة الفروع والمبيعات من خارج مقر العمل.",
            "تتطلّب تحديثاً يدوياً لكل جهاز وتوقفاً مؤقتاً للخدمة.",
            "محدودة عند الحاجة إلى صلاحيات متعددة أو توسّع لاحق."
          ],
          aalij_title: "الأنظمة الحديثة عبر Aalij.dev",
          aalij_items: [
            "وصول آمن إلى التقارير والعمليات من الهاتف أو الحاسوب.",
            "فصل بيانات كل فرع أو مستخدم بصلاحيات محددة.",
            "إمكانية العمل المحلي مع المزامنة التلقائية عند توفر الاتصال.",
            "نشر منظّم وتحديثات متتابعة دون إيقاف العمل اليومي."
          ],
          cta_btn: "ناقش متطلبات مشروعك"
        }
      },
      projects: {
        badge: "الأعمال المختارة • 6 مشاريع وحلول",
        title: "مشاريع عملية ومكتبات مفتوحة المصدر",
        subtitle:
          "مجموعة مختارة من الأعمال المصرّح بعرضها معمارياً، إلى جانب مشاريع مفتوحة المصدر على GitHub توضّح أسلوب البناء والتنفيذ.",
        privacy_banner:
          "احتراماً لخصوصية العملاء واتفاقيات السرية، أعرض هنا نظرة عامة معمارية فقط للمشاريع الخاصة دون نشر الشيفرات المصدرية أو الروابط أو بيانات العملاء.",
        case_prefix: "مشروع",
        filters: {
          all: "الكل",
          mobile: "تطبيقات الجوال",
          saas: "الويب والأنظمة",
          pos: "نقاط البيع والطباعة"
        },
        labels: {
          symptom: "التحدي",
          diagnosis: "السبب",
          cure: "الحل المنفّذ",
          impact: "النتيجة",
          capabilities: "المزايا الأساسية"
        },
        privacy_tag: "ملخص معماري خاص",
        open_source_tag: "مفتوح المصدر (MIT)",
        screens_count: "{count} صور",
        open_case: "اقرأ التفاصيل",
        view_repo: "GitHub",
        request_similar: "مشروع مشابه",
        modal: {
          close: "إغلاق",
          prev: "السابق",
          next: "التالي",
          slide_info: "صورة {current} من {total}",
          nda_note: "رسم توضيحي مبسّط للمعمارية يحفظ خصوصية العميل وبياناته.",
          cta_prompt: "هل تواجه تحدياً مشابهاً في مشروعك؟",
          cta_btn: "راسلني لمناقشة الحل"
        }
      },
      services: {
        badge: "مجالات العمل",
        title: "كيف يمكنني مساعدتك؟",
        subtitle:
          "تركيز عملي على بناء الأنظمة المتكاملة وربط الواجهة بالخادم والتشغيل، لتستلم منتجاً واضحاً وقابلاً للتطوير.",
        pain_label: "المشكلة المستهدفة:",
        deliverable_label: "المُخرج العملي:",
        items: [
          {
            number: "01",
            icon: "Server",
            title: "أنظمة الويب ولوحات الإدارة السحابية",
            painSolved: "تشتّت السجلات، ضعف الرؤية على الأرقام، أو الحاجة لمنصة إدارة متعدّدة الصلاحيات.",
            desc: "تطوير منصات ويب ولوحات تحكم باستخدام Laravel و Go و React مع فصل واضح للبيانات والصلاحيات وتقارير منظّمة.",
            deliverable: "منصة ويب متكاملة بصلاحيات واضحة وواجهات برمجة منظّمة",
            tags: ["إدارة فروع", "صلاحيات", "لوحات تحكم", "تقارير"]
          },
          {
            number: "02",
            icon: "Smartphone",
            title: "تطبيقات الجوال والأنظمة متعددة المنصات",
            painSolved: "بطء التطبيقات، ضعف دعم اللغة العربية RTL، أو تعقيد استخدامها على الهواتف.",
            desc: "بناء تطبيقات Flutter و Dart متجاوبة باللغتين العربية والإنجليزية مع إدارة حالة نظيفة وتخزين محلي عند الحاجة.",
            deliverable: "تطبيق Android وiOS جاهز للإطلاق بواجهة واضحة وسريعة",
            tags: ["Flutter / Dart", "دعم عربي RTL", "تخزين محلي", "إشعارات"]
          },
          {
            number: "03",
            icon: "Printer",
            title: "نقاط البيع والعمل دون اتصال والطباعة",
            painSolved: "توقّف البيع عند انقطاع الإنترنت أو بطء خطوات طباعة الفواتير في المتاجر والمطاعم.",
            desc: "تنفيذ واجهات كاشير تحفظ العمليات محلياً وتزامنها لاحقاً، مع خيارات طباعة محلية (LAN) وبديل سحابي عبر المتصفح.",
            deliverable: "نظام نقاط بيع يعمل دون اتصال مع آلية طباعة موثوقة",
            tags: ["دون اتصال", "مزامنة", "طباعة LAN", "بديل متصفح"]
          },
          {
            number: "04",
            icon: "Cloud",
            title: "التشغيل والحاويات والأتمتة",
            painSolved: "تعقيد نشر التحديثات، غياب النسخ الاحتياطي، أو تكرار مهام يدوية قابلة للأتمتة.",
            desc: "إعداد بيئات Docker وخطوط CI/CD مع Nginx وإدارة نسخ احتياطي آلي، وتجربة تدفقات عمل مدعومة بالذكاء الاصطناعي.",
            deliverable: "نشر قابل للتكرار مع بيئة مستقرة وتوثيق تشغيلي",
            tags: ["Docker", "CI/CD", "Nginx", "أتمتة"]
          }
        ]
      },
      contact: {
        badge: "تواصل معي",
        title: "شاركني المشكلة أو الفكرة… وسأردّ عليك بخطة واضحة",
        subtitle:
          "يمكنك التواصل معي مباشرة عبر البريد الإلكتروني أو LinkedIn أو GitHub لمناقشة مشروع عمل عن بُعد أو نظام جديد.",
        channels_title: "قنوات التواصل المباشر",
        channels_desc: "أفضّل التواصل عبر البريد الإلكتروني أو الرسائل المهنية المباشرة:",
        channel_email_title: "البريد الإلكتروني",
        channel_linkedin_title: "الملف المهني",
        channel_github_title: "المستودعات المفتوحة",
        nda_guarantee:
          "تُعامل تفاصيل مشروعك وأفكارك بخصوصية تامة منذ الرسالة الأولى.",
        form_title: "جهّز رسالة مشروعك",
        form_desc: "املأ التفاصيل المختصرة لفتحها مباشرة في تطبيق البريد أو نسخ نصها.",
        name_label: "الاسم أو الجهة *",
        name_placeholder: "مثال: محمد الأحمد / شركة الأفق",
        email_label: "بريدك الإلكتروني للرد (اختياري)",
        email_placeholder: "name@company.com",
        service_label: "نوع الحاجة",
        service_options: {
          saas: "نظام ويب أو لوحة إدارة",
          mobile: "تطبيق جوال (Flutter)",
          pos: "نظام نقاط بيع أو مزامنة دون اتصال",
          cloud: "تشغيل، Docker، أو تطوير نظام قائم",
          hiring: "فرصة عمل أو تعاون عن بُعد"
        },
        ref_label: "مشروع مشابه من المعرض (اختياري)",
        ref_placeholder: "اختر مثالاً مشابهاً إن رغبت...",
        notes_label: "وصف مختصر للمشكلة أو المطلوب *",
        notes_placeholder: "اذكر الهدف الأساسي أو العقبة التي ترغب في حلّها...",
        btn_email: "فتح في تطبيق البريد",
        btn_copy: "نسخ نص الرسالة",
        copied_label: "تم النسخ",
        validation_error: "يرجى كتابة الاسم ووصف مختصر للمشكلة أو الفكرة أولاً.",
        email_notice: "تم تجهيز نص الرسالة لفتحها في تطبيق البريد الإلكتروني الافتراضي لديك.",
        copied_notice: "تم نسخ نص الرسالة إلى الحافظة. يمكنك لصقها وإرسالها إلى info@aalij.dev.",
        copy_error: "تعذّر النسخ التلقائي. يرجى تحديد النص ونسخه يدوياً أو استخدام زر البريد.",
        ref_attached_label: "المشروع المرجعي:"
      },
      footer: {
        brand_tag: "Aalij.dev — الموقع الشخصي لحسين غزال، مطوّر برمجيات",
        nav_title: "روابط سريعة",
        rights: "© {year} حسين غزال — Aalij.dev.",
        motto: "تطوير عملي لتطبيقات الجوال والويب."
      }
    },

    en: {
      metaTitle: "Aalij.dev | Hussien Ghazal — Software Developer (Flutter, Go, Laravel, React)",
      nav: {
        philosophy: "Process",
        projects: "Projects",
        services: "Services",
        contact: "Contact",
        cta: "Get in Touch",
        themeLight: "Light Mode",
        themeDark: "Dark Mode"
      },
      hero: {
        kicker: "Hussien Ghazal • Software Developer • Aalij.dev",
        title_line: "Finding the root cause first—then building clear, reliable software.",
        subtitle:
          "I'm Hussien Ghazal, a Software Developer building end-to-end mobile and web applications with Flutter, Go, Laravel, React, and Docker. I start by mapping how the work actually runs, then build practical software that reduces manual friction and errors.",
        cta_primary: "Share Your Problem",
        cta_secondary: "View Selected Work",
        stack_label: "Core Stack:",
        lens: {
          header: "How I Break Down Everyday Bottlenecks",
          sub: "Pick a common scenario to inspect the approach:",
          symptom_label: "Observed Problem",
          diagnosis_label: "Root Cause",
          cure_label: "Proposed Fix",
          cases: [
            {
              id: "fragmented",
              tab: "Branch Drift",
              symptom: "Branches track numbers in separate sheets, leading to conflicting totals and late error discovery.",
              diagnosis: "The issue is rarely staff negligence—there is no single system isolating each branch while keeping data synchronized.",
              cure: "Build a unified web platform with clear role permissions, isolated branch workspaces, and consistent updates.",
              outcome: "Accurate, consistent numbers across every branch"
            },
            {
              id: "offline",
              tab: "Network Drops",
              symptom: "Internet drops during peak hours, halting checkout screens and slowing down queues.",
              diagnosis: "Traditional web tools wait on a live server response for every receipt instead of persisting locally first.",
              cure: "Build an offline-first cashier that stores sales locally in SQLite and syncs automatically once connectivity returns.",
              outcome: "Uninterrupted checkout and printing regardless of signal"
            },
            {
              id: "manual",
              tab: "Order Chaos",
              symptom: "Orders arrive via scattered messages and notes, causing missed details and slow handoffs.",
              diagnosis: "No single digital flow connects customer requests, dispatch, and management screens.",
              cure: "Connect the customer app, driver app, and merchant panel into one structured workflow with instant notifications.",
              outcome: "Clearer order handoffs and traceable status updates"
            }
          ]
        },
        manifesto: {
          quote:
            "Useful software removes daily friction instead of adding new complexity. Start with the actual problem, then pick the simplest architecture that solves it reliably.",
          tag: "Aalij.dev Approach"
        },
        pillars: [
          { value: "Flutter & Go", label: "Cross-platform apps & fast backend services", isMono: true },
          { value: "Laravel & React", label: "Maintainable web systems & dashboards", isMono: true },
          { value: "Remote", label: "Collaborating with teams locally & worldwide", isMono: false },
          { value: "Open Source", label: "MIT reference kits published on GitHub", isMono: false }
        ]
      },
      philosophy: {
        badge: "How I Work",
        title: "Clear diagnosis before writing the first line of code.",
        subtitle:
          "Rather than forcing your workflow into rigid templates, I collaborate directly with you to scope a focused system and deliver testable milestones along the way.",
        stages: [
          {
            number: "01",
            title: "Map the Real Workflow",
            desc: "Review day-to-day steps to locate delays, duplicated data entry, and recurring mistakes."
          },
          {
            number: "02",
            title: "Agree on Scope & Architecture",
            desc: "Document the root cause, core features, technical tradeoffs, and timeline upfront."
          },
          {
            number: "03",
            title: "Build in Testable Increments",
            desc: "Share working previews early so real usage validates decisions before launch."
          },
          {
            number: "04",
            title: "Deploy & Document",
            desc: "Ship with Docker, automated backups, and concise documentation for ongoing maintenance."
          }
        ],
        comparison: {
          tag: "Architecture Tradeoff",
          title: "Single-Device Tools vs. Modern Online Systems",
          subtitle:
            "When operations span multiple locations or require remote visibility, a connected web architecture avoids the bottlenecks of isolated desktop software.",
          legacy_title: "Isolated Single-Device Software",
          legacy_items: [
            "Tied to one machine—hardware failure halts work and risks data loss.",
            "Difficult to monitor branches or sales reports remotely.",
            "Updates require manual installation and temporary downtime.",
            "Limited support for role-based permissions or future growth."
          ],
          aalij_title: "Modern Systems via Aalij.dev",
          aalij_items: [
            "Secure access to operations and reports from desktop or mobile.",
            "Clear isolation between branches, accounts, and staff roles.",
            "Offline-first local persistence with automatic sync where needed.",
            "Repeatable Docker deployments and incremental updates."
          ],
          cta_btn: "Discuss Your Requirements"
        }
      },
      projects: {
        badge: "Selected Work • 6 Projects & Kits",
        title: "Practical Systems & Open-Source Repositories",
        subtitle:
          "Authorized high-level overviews of client work alongside public MIT repositories on GitHub that demonstrate implementation details.",
        privacy_banner:
          "To respect client confidentiality, private engagements are summarized at a high architectural level only—no source code, private URLs, or client data are exposed.",
        case_prefix: "Project",
        filters: {
          all: "All",
          mobile: "Mobile Apps",
          saas: "Web & Systems",
          pos: "POS & Printing"
        },
        labels: {
          symptom: "Challenge",
          diagnosis: "Root Cause",
          cure: "Solution Built",
          impact: "Outcome",
          capabilities: "Key Highlights"
        },
        privacy_tag: "Private Overview",
        open_source_tag: "Open Source (MIT)",
        screens_count: "{count} Views",
        open_case: "Read Details",
        view_repo: "GitHub",
        request_similar: "Similar Project",
        modal: {
          close: "Close",
          prev: "Previous",
          next: "Next",
          slide_info: "Image {current} of {total}",
          nda_note: "Simplified schematic diagram keeping client data confidential.",
          cta_prompt: "Dealing with a similar problem in your project?",
          cta_btn: "Email Me to Discuss"
        }
      },
      services: {
        badge: "Capabilities",
        title: "Where I Can Help",
        subtitle:
          "Focused on end-to-end mobile, web, and backend delivery—combining clear interfaces with maintainable deployment.",
        pain_label: "Problem Addressed:",
        deliverable_label: "Concrete Deliverable:",
        items: [
          {
            number: "01",
            icon: "Server",
            title: "Web Platforms & Management Dashboards",
            painSolved: "Scattered spreadsheets, unclear reporting, or missing role-based controls.",
            desc: "Build full-stack web tools with Laravel, Go, and React featuring clean APIs, structured data isolation, and practical reporting.",
            deliverable: "A documented web platform with role-based access and clean APIs",
            tags: ["Multi-Branch", "RBAC", "Dashboards", "Reports"]
          },
          {
            number: "02",
            icon: "Smartphone",
            title: "Cross-Platform Mobile Apps (Flutter)",
            painSolved: "Slow mobile experiences, broken Arabic RTL layouts, or hard-to-maintain codebases.",
            desc: "Develop bilingual Arabic/English Flutter & Dart applications with clean state management and local caching.",
            deliverable: "Store-ready iOS & Android app built from a single codebase",
            tags: ["Flutter / Dart", "Arabic RTL", "Local Cache", "Alerts"]
          },
          {
            number: "03",
            icon: "Printer",
            title: "Offline-First POS & Print Routing",
            painSolved: "Stopped checkouts during outages or fragile browser-to-printer workflows.",
            desc: "Build local-first cashier interfaces with automatic sync, plus LAN print routing with a client-side browser fallback for cloud setups.",
            deliverable: "Resilient offline POS with clear print-routing constraints",
            tags: ["Offline-First", "Auto Sync", "LAN Print", "Browser Fallback"]
          },
          {
            number: "04",
            icon: "Cloud",
            title: "Deployment, Docker & Workflow Automation",
            painSolved: "Error-prone manual deployments, missing backups, or repetitive operational steps.",
            desc: "Containerize apps with Docker, Nginx, and CI/CD pipelines, alongside practical AI workflow automation (staging/prototype work disclosed clearly).",
            deliverable: "Repeatable container setup, CI checks, and operational notes",
            tags: ["Docker", "CI/CD", "Nginx", "AI Workflows"]
          }
        ]
      },
      contact: {
        badge: "Contact",
        title: "Share the Problem—Let's Outline a Practical Next Step",
        subtitle:
          "Reach me directly via email, LinkedIn, or GitHub to discuss remote roles, freelance projects, or technical collaboration.",
        channels_title: "Direct Channels",
        channels_desc: "Best ways to reach me directly:",
        channel_email_title: "Email Address",
        channel_linkedin_title: "LinkedIn Profile",
        channel_github_title: "Open-Source Work",
        nda_guarantee:
          "Your project details and business ideas remain confidential from the very first message.",
        form_title: "Draft a Project Message",
        form_desc: "Fill in a short brief to open it in your email app or copy the text.",
        name_label: "Your Name or Organization *",
        name_placeholder: "e.g., Alex Carter / Northwind Labs",
        email_label: "Your Reply Email (Optional)",
        email_placeholder: "name@company.com",
        service_label: "What Is This About?",
        service_options: {
          saas: "Web Platform or Management Dashboard",
          mobile: "Flutter Mobile Application",
          pos: "Offline-First POS or Sync Workflow",
          cloud: "Docker, CI/CD, or Existing System Work",
          hiring: "Remote Role or Collaboration"
        },
        ref_label: "Reference Project (Optional)",
        ref_placeholder: "Select a similar project if relevant...",
        notes_label: "Brief Description of the Problem or Goal *",
        notes_placeholder: "What are you trying to build or fix?",
        btn_email: "Open in Email App",
        btn_copy: "Copy Message",
        copied_label: "Copied",
        validation_error: "Please enter your name and a short description first.",
        email_notice: "Prepared your message for your default email client.",
        copied_notice: "Message copied to clipboard. Send it anytime to info@aalij.dev.",
        copy_error: "Automatic copy failed. Please copy manually or use the email button.",
        ref_attached_label: "Reference project:"
      },
      footer: {
        brand_tag: "Aalij.dev — Portfolio of Hussien Ghazal, Software Developer",
        nav_title: "Quick Links",
        rights: "© {year} Hussien Ghazal — Aalij.dev.",
        motto: "Practical mobile and web software."
      }
    }
  },

  projects: [
    {
      id: "car-inspection",
      caseNumber: "01",
      category: "saas",
      categories: ["saas"],
      visualType: "screenshots",
      isPrivateClient: false,
      stack: ["React", "Laravel", "MySQL", "PDF"],
      sector: {
        ar: "مراكز فحص السيارات",
        en: "Vehicle Inspection Centers"
      },
      title: {
        ar: "منصة الفحص الذكي للسيارات وإصدار التقرير الفني",
        en: "Car Inspection Web Platform & PDF Reporting"
      },
      scopeTag: {
        ar: "مخطط تفاعلي للهيكل + مقارنة قوة المحرك + قوالب فحص + PDF",
        en: "Interactive Body Diagram + Dyno Comparison + Custom Templates + PDF"
      },
      symptom: {
        ar: "بطء فحص السيارات بالورق، وصعوبة عرض حالة الطلاء والهيكل للمشتري بشكل واضح ومنظّم.",
        en: "Paper inspection sheets slowed down technicians and made paint/body findings hard to present clearly to buyers."
      },
      diagnosis: {
        ar: "إدخال أكثر من 126 بند فحص يدوياً ثم إعادة تنسيقها للطباعة كان يستنزف الوقت ويزيد احتمال الأخطاء.",
        en: "Filling out 126+ checkpoints on paper and retyping them into printable reports wasted time and introduced typos."
      },
      cure: {
        ar: "بنيتُ منصة ويب يحدّد فيها الفاحص حالة كل قطعة على مخطط تفاعلي، ويسجّل قراءات المحرك، مع قوالب فحص مرنة وإصدار تقرير PDF مباشر.",
        en: "Built a web platform with a clickable car body diagram, dyno output comparison, customizable inspection templates, and direct PDF report export."
      },
      impact: {
        ar: "تحويل مسار الفحص والأرشفة إلى عملية رقمية واضحة قابلة للرجوع إليها والبحث في أي وقت.",
        en: "Turned manual inspection and archiving into a structured digital workflow with searchable history."
      },
      capabilities: ["مخطط تفاعلي للهيكل", "قياس قوة المحرك", "قوالب فحص مخصصة", "تقرير PDF", "أرشيف رقمي"],
      capabilitiesEn: ["Interactive Body Diagram", "Dyno Comparison", "Custom Templates", "PDF Reports", "Saved Archive"],
      screenshots: [
        {
          src: "/images/projects/car-inspection/body_inspection.png",
          caption: {
            ar: "مخطط تفاعلي لهيكل السيارة لتحديد حالة كل قطعة بضغطة واحدة",
            en: "Interactive body diagram to record each panel's paint and condition"
          }
        },
        {
          src: "/images/projects/car-inspection/dyno_inspection.png",
          caption: {
            ar: "شاشة قياس قوة المحرك ومقارنتها بالقوة الأصلية من المصنع",
            en: "Engine horsepower screen comparing measured output against factory spec"
          }
        },
        {
          src: "/images/projects/car-inspection/templates_builder.png",
          caption: {
            ar: "أداة لتخصيص قوالب وبنود الفحص حسب احتياج المركز",
            en: "Builder for customizing inspection packages and checkpoint templates"
          }
        }
      ]
    },
    {
      id: "offline-pos",
      caseNumber: "02",
      category: "pos",
      categories: ["pos", "mobile"],
      visualType: "offline-sync",
      isPrivateClient: true,
      stack: ["Flutter", "Dart", "SQLite", "Thermal Print"],
      sector: {
        ar: "نقاط البيع والمقاهي",
        en: "Retail & Hospitality POS"
      },
      title: {
        ar: "Farawla POS — نظام كاشير يعمل دون اتصال بالإنترنت",
        en: "Farawla POS — Offline-First Cashier"
      },
      scopeTag: {
        ar: "واجهة لمس محلية + حفظ فوري + مزامنة تلقائية عند عودة الشبكة",
        en: "Touchscreen Local Cashier + SQLite Storage + Auto Sync"
      },
      symptom: {
        ar: "توقّف إصدار الفواتير وتعطّل البيع في المتاجر كلما ضعف الإنترنت أو انقطع أثناء أوقات الذروة.",
        en: "Checkout and receipt printing stalled whenever store internet connectivity dropped during peak hours."
      },
      diagnosis: {
        ar: "كان الاعتماد المباشر على الخادم لكل فاتورة يمنع إتمام البيع محلياً رغم عدم حاجة الصندوق لاتصال مستمر.",
        en: "Blocking every receipt on a live server request prevented local sales that should never depend on Wi-Fi."
      },
      cure: {
        ar: "طوّرتُ واجهة كاشير باللمس تحفظ المبيعات محلياً في SQLite فوراً، وتدعم الطباعة الحرارية والمزامنة التلقائية عند عودة الاتصال.",
        en: "Built a touch-friendly Arabic cashier persisting every order locally in SQLite first, with thermal printing and automatic sync on reconnect."
      },
      impact: {
        ar: "استمرار البيع وإصدار الفواتير دون انقطاع مع تجميع تقارير اليوم بدقة في لوحة الإدارة.",
        en: "Uninterrupted checkout operations with accurate end-of-day totals synced back to management."
      },
      capabilities: ["عمل دون اتصال", "تخزين SQLite", "مزامنة تلقائية", "واجهة لمس عربية", "طباعة حرارية"],
      capabilitiesEn: ["Offline-First", "SQLite Storage", "Auto Sync", "Arabic Touch UI", "Thermal Printing"],
      screenshots: []
    },
    {
      id: "delivery-app",
      caseNumber: "03",
      category: "mobile",
      categories: ["mobile", "saas"],
      visualType: "logistics",
      isPrivateClient: true,
      stack: ["Flutter", "Laravel", "Maps", "Push Notifications"],
      sector: {
        ar: "التوصيل والطلبات المحلية",
        en: "Local Delivery & Orders"
      },
      title: {
        ar: "ZD Delivery System — منظومة طلبات وتوصيل متعددة التطبيقات",
        en: "ZD Delivery System — Multi-App Order Workflow"
      },
      scopeTag: {
        ar: "تطبيق للعملاء + تطبيق للسائقين + لوحة إدارة للمتاجر",
        en: "Customer App + Driver App + Merchant Panel"
      },
      symptom: {
        ar: "تأخّر الطلبات وتشتّت العناوين واختلاف أجور التوصيل نتيجة الاعتماد على الاتصالات والرسائل اليدوية.",
        en: "Manual phone calls caused late deliveries, missing customer locations, and inconsistent delivery fees."
      },
      diagnosis: {
        ar: "غياب خريطة مشتركة ومنظومة موحّدة تربط العميل بالمتجر وأقرب سائق وتحسب المسافة تلقائياً.",
        en: "No shared map or dispatch workflow linked buyers, stores, and drivers around consistent distance pricing."
      },
      cure: {
        ar: "نفّذتُ تطبيق عملاء لتحديد الموقع على الخريطة مرتبطاً بتطبيق سائقين ولوحة تحكم لإدارة الطلبات وإرسال الإشعارات الفورية.",
        en: "Built a customer app with map pinning connected to a driver dispatch app and merchant dashboard with instant push notifications."
      },
      impact: {
        ar: "تتبّع أوضح لحالة كل طلب من الإنشاء حتى التسليم مع تقليل الأخطاء اليدوية في العناوين والأسعار.",
        en: "Clear order flow from checkout to doorstep with fewer manual address and pricing mistakes."
      },
      capabilities: ["تطبيق عملاء", "تطبيق سائقين", "تحديد الموقع", "إشعارات فورية", "حساب أجرة التوصيل"],
      capabilitiesEn: ["Customer App", "Driver App", "Map Pinning", "Push Notifications", "Distance Pricing"],
      screenshots: []
    },
    {
      id: "fintech-exchange",
      caseNumber: "04",
      category: "mobile",
      categories: ["mobile", "saas"],
      visualType: "fintech-shield",
      isPrivateClient: true,
      stack: ["Flutter", "Go", "WebSockets", "Biometrics"],
      sector: {
        ar: "التحويلات وأسعار الصرف",
        en: "Currency Exchange & Transfers"
      },
      title: {
        ar: "Exchanger Pro — تطبيق صرافة وتحويلات مع تحديث لحظي",
        en: "Exchanger Pro — Live-Rate Exchange App"
      },
      scopeTag: {
        ar: "مشاركة سريعة للإيصال + تحديث لحظي للأسعار + دخول بالبصمة",
        en: "Receipt Sharing + Live WebSocket Rates + Biometric Auth"
      },
      symptom: {
        ar: "بطء إرسال صور إيصالات الدفع وتفاوت أسعار الصرف بين العميل والموظف أثناء تنفيذ الطلب.",
        en: "Slow manual receipt uploads and out-of-sync exchange rates caused friction during active transfers."
      },
      diagnosis: {
        ar: "إجراءات رفع الملفات التقليدية مع غياب مزامنة لحظية للأسعار ومصادقة سريعة وآمنة.",
        en: "Manual file picking and polling-based rate views lacked instant updates and streamlined authentication."
      },
      cure: {
        ar: "أضفتُ مشاركة الإيصال مباشرة إلى التطبيق مع تحديثات لحظية عبر WebSockets ودخول بالبصمة ومتابعة واضحة لحالة كل معاملة.",
        en: "Added direct receipt sharing, live WebSocket rate updates, biometric authentication, and clear transaction status tracking."
      },
      impact: {
        ar: "خطوات أقل لإرسال الطلب ووضوح أكبر في الأسعار وحالة التحويل لكل من العميل والموظف.",
        en: "Faster order submission and clearer rate visibility for both customers and operators."
      },
      capabilities: ["مشاركة الإيصال", "تحديث لحظي", "دخول بالبصمة", "متابعة الحالة", "خادم Go"],
      capabilitiesEn: ["Receipt Sharing", "WebSocket Live Rates", "Biometric Login", "Status Tracking", "Go Backend"],
      screenshots: []
    },
    {
      id: "offline-first-sync-kit",
      caseNumber: "05",
      category: "mobile",
      categories: ["mobile", "saas"],
      visualType: "multi-tenant",
      isPrivateClient: false,
      repoUrl: "https://github.com/HussienGhazal/offline-first-sync-kit",
      stack: ["Go 1.22", "Dart", "Flutter BLoC", "Docker", "CI/CD"],
      sector: {
        ar: "مشروع مفتوح المصدر • MIT",
        en: "Open Source • MIT"
      },
      title: {
        ar: "offline-first-sync-kit — قالب مزامنة دون اتصال (Go + Dart)",
        en: "offline-first-sync-kit — Go + Dart/Flutter Sync Starter"
      },
      scopeTag: {
        ar: "خادم Go 1.22 + نواة Dart خالصة + Flutter BLoC/Cubit + Docker",
        en: "Go 1.22 Server + Pure Dart Core + Flutter BLoC/Cubit + Docker"
      },
      symptom: {
        ar: "تكرار كتابة منطق طابور العمليات والمزامنة وحل التعارضات عند بناء أي تطبيق يعمل دون اتصال.",
        en: "Rebuilding offline queues, retry backoff, and sync contracts from scratch across every offline-first app."
      },
      diagnosis: {
        ar: "اختلاط منطق المزامنة بطبقة الواجهة يجعل الاختبار والتكرار عبر مشاريع مختلفة صعباً ومكلفاً.",
        en: "Tightly coupling sync logic to UI widgets makes testing and reuse across projects brittle."
      },
      cure: {
        ar: "نشرتُ مشروعاً مفتوح المصدر يفصل نواة المزامنة بـ Pure Dart، ويربطها بـ Flutter BLoC/Cubit وخادم Go 1.22 مع Docker واختبارات CI.",
        en: "Published an MIT starter isolating sync primitives in Pure Dart, paired with Flutter BLoC/Cubit, a Go 1.22 backend, Docker, and CI."
      },
      impact: {
        ar: "مرجع عملي عام يمكن تصفّحه وتشغيله مباشرة لفهم أسلوب التصميم والبنية والاختبار.",
        en: "Public reference repository demonstrating clean separation, container setup, and automated checks."
      },
      capabilities: ["Go 1.22", "Pure Dart", "Flutter BLoC/Cubit", "Docker", "CI Workflows"],
      capabilitiesEn: ["Go 1.22", "Pure Dart", "Flutter BLoC/Cubit", "Docker", "CI Workflows"],
      screenshots: []
    },
    {
      id: "laravel-print-fallback",
      caseNumber: "06",
      category: "pos",
      categories: ["pos", "saas"],
      visualType: "silent-print",
      isPrivateClient: false,
      repoUrl: "https://github.com/HussienGhazal/laravel-print-fallback",
      stack: ["PHP", "Laravel", "PHPUnit", "Node Tests", "CI"],
      sector: {
        ar: "مشروع مفتوح المصدر • MIT",
        en: "Open Source • MIT"
      },
      title: {
        ar: "laravel-print-fallback — توجيه الطباعة مع بديل للمتصفح",
        en: "laravel-print-fallback — Hybrid LAN & Browser Print Routing"
      },
      scopeTag: {
        ar: "طباعة LAN عبر الخادم + بديل iframe عبر المتصفح في السحابة",
        en: "Server-Side LAN Printing + Cloud Client-Side iframe Fallback"
      },
      symptom: {
        ar: "فشل الطباعة المباشرة من خادم سحابي إلى طابعات الشبكة المحلية، مع عدم وضوح حدود كل أسلوب.",
        en: "Confusion between server-side LAN printing and cloud deployments that cannot reach local printers directly."
      },
      diagnosis: {
        ar: "البروتوكولات مثل RAW TCP 9100 (@PJL) أو Spooler/CUPS تعمل داخل الشبكة المحلية (LAN/On-Prem) فقط، وليس من السحابة إلى طابعة المستخدم.",
        en: "RAW TCP 9100 (@PJL, PDF Direct/PostScript) and Spooler/CUPS run server-side on LAN/on-prem networks only—never cloud-to-local."
      },
      cure: {
        ar: "نشرتُ نموذجاً مفتوح المصدر يوضّح المسار المحلي على الخادم مع التحوّل التلقائي إلى طباعة المتصفح عبر hidden same-origin iframe و Blob objectUrl في النشر السحابي، مدعوماً باختبارات PHPUnit و Node.",
        en: "Published an MIT showcase combining LAN server drivers with automatic client-side fallback via a hidden same-origin iframe and Blob objectUrl, backed by PHPUnit, Node tests, and CI."
      },
      impact: {
        ar: "مرجع عام وواضح يوثّق القيود الحقيقية للطباعة من الويب دون تعقيد أو وعود غير واقعية.",
        en: "Clear public reference documenting real web-printing constraints with tested fallback handling."
      },
      capabilities: ["PHP / Laravel", "LAN TCP 9100", "iframe Fallback", "PHPUnit", "GitHub Actions CI"],
      capabilitiesEn: ["PHP / Laravel", "LAN TCP 9100", "iframe Fallback", "PHPUnit", "GitHub Actions CI"],
      screenshots: []
    }
  ]
};
