// Centralized bilingual editorial data & NDA-safe diagnostic case files for Aalij Studio (aalij.dev)

export const BRAND_DATA = {
  studio: {
    name: {
      ar: "فريق عالِج",
      en: "Aalij Studio"
    },
    subtitle: {
      ar: "تشخيص هندسي وعلاج رقمي متكامل",
      en: "Systems Diagnosis & Digital Engineering"
    },
    brandDomain: "aalij.dev",
    email: "hussien.ghazal98@gmail.com",
    phone: "+963949359837",
    whatsappUrl: "https://wa.me/963949359837",
    linkedinUrl: "https://www.linkedin.com/in/hussien-ghazal-548813286",
    githubUrl: "https://github.com/HussienGhazal",
    location: {
      ar: "نعمل عن بُعد مع الشركات وروّاد الأعمال في العالم العربي وخارجه",
      en: "Operating remotely with businesses and founders across MENA and worldwide"
    }
  },

  i18n: {
    ar: {
      metaTitle: "aalij.dev | فريق عالِج — نشخّص المشكلة ونبتكر لها العلاج الرقمي",
      nav: {
        philosophy: "المنهجية",
        projects: "سِجل الحالات",
        services: "القدرات",
        contact: "ابدأ التشخيص",
        cta: "اطلب تشخيصاً",
        themeLight: "الوضع الفاتح",
        themeDark: "الوضع الداكن"
      },
      hero: {
        kicker: "فريق عالِج الهندسي • aalij.dev",
        title_line: "نكتشفُ العِلّة في جذور العمل، ونبتكرُ لها العلاجَ الرقميّ الأدق.",
        subtitle:
          "نحن فريقٌ هندسيٌّ متكامل؛ لا نبدأ بكتابة الشيفرة قبل أن نفهم أين ينزف وقتك وأرباحك. نرصد الخلل حيث يعتاده الآخرون، نُشخّص سببه الحقيقي، ثم نصمّم له منظومةً سحابيةً أو تطبيقاً يعالج الجذر لا العَرَض.",
        cta_primary: "اطلب جلسة تشخيص لعملك",
        cta_secondary: "تصفّح سِجل الحالات المُعالَجة",
        lens: {
          header: "عدسة التشخيص التفاعلية",
          sub: "اختر عَرَضاً شائعاً لترى كيف نشخّصه ونعالجه:",
          symptom_label: "العَرَض الظاهر",
          diagnosis_label: "التشخيص الجذري",
          cure_label: "العلاج من عالِج",
          cases: [
            {
              id: "fragmented",
              tab: "تضارب الفروع",
              symptom: "كل فرع يعمل بملفات وجداول منفصلة؛ الأرصدة تتضارب والمالك يكتشف الخطأ بعد فوات الأوان.",
              diagnosis: "المشكلة ليست في الموظفين، بل في غياب نواة بيانات موحّدة وعزلٍ آمن للصلاحيات والعمليات المتزامنة.",
              cure: "نبني منظومة SaaS مركزية متعددة المكاتب بعزلٍ تام لكل فرع وقفلٍ فوري يمنع التضارب اللحظي.",
              outcome: "مزامنة فورية للأرصدة والعمليات دون أخطاء مزدوجة"
            },
            {
              id: "offline",
              tab: "توقّف البيع",
              symptom: "ينقطع الإنترنت في ساعة الذروة، فيتجمّد الكاشير، وتتراكم الطوابير، وتضيع فواتير أو تتكرر.",
              diagnosis: "النظام يعتمد كلياً على السحابة في كل نقرة، دون قاعدة بيانات محلية ذكية تدير البيع الصامت.",
              cure: "نصمّم تطبيق نقاط بيع يعمل محلياً 100% دون إنترنت، ويزامن كل الفواتير بذكاء فور عودة الشبكة.",
              outcome: "استمرارية بيع صفرية التوقّف حتى في أسوأ ظروف الاتصال"
            },
            {
              id: "manual",
              tab: "تشتّت الطلبات",
              symptom: "الطلبات تصل عبر رسائل متفرقة وأوراق مبعثرة، فتضيع العناوين وتتأخر الطابعات وتكثر الأخطاء.",
              diagnosis: "غياب مسار رقمي موحّد يربط العميل بالمطبخ أو المخزن والطابعة والسائق في حلقة آلية واحدة.",
              cure: "نربط تطبيقات الجوال ولوحة التحكم بجسور طباعة صامتة وخرائط دقيقة تحوّل الطلب للتنفيذ بضغطة واحدة.",
              outcome: "تقليص زمن التنفيذ وإزالة التشتّت اليدوي بالكامل"
            }
          ]
        },
        manifesto: {
          quote: "البرمجة ليست غاية… بل علاجٌ مُصمَّم على مقاس المشكلة. نوجد المرض حيث يعتاده الآخرون، ثم نبتكر له العلاج الذي يصمد في الواقع.",
          tag: "ميثاق فريق عالِج الهندسي"
        },
        pillars: [
          { value: "10+", label: "حالات تشغيلية مُعالَجة ميدانياً" },
          { value: "360°", label: "فريق متكامل: تحليل، تصميم، برمجة، خوادم" },
          { value: "SaaS", label: "بنية سحابية قابلة للنمو والاشتراكات" },
          { value: "NDA", label: "حماية كاملة لأسرار وبيانات العملاء" }
        ]
      },
      philosophy: {
        badge: "منهجية عالِج • من العَرَض إلى الشفاء",
        title: "كل مشكلةٍ تشغيلية لها عَرَضٌ ظاهر وجذرٌ خفي؛ نُعالج الجذر لا العَرَض.",
        subtitle:
          "في عالم البرمجيات المعلّبة، تُفرض عليك قوالب جاهزة تُخفي الخلل ولا تحلّه. أما نحن في عالِج، فنبدأ من الميدان لنصوغ حلاً يلتئم تماماً مع طبيعة عملك.",
        stages: [
          {
            number: "01",
            title: "نرصد الخلل حيث يعتاده الآخرون",
            desc: "نجلس مع فريقك ونراجع دورة العمل الفعلية لنكتشف الاختناقات الصامتة التي تستنزف الوقت والمال يومياً."
          },
          {
            number: "02",
            title: "تشخيصٌ جذري قبل أي سطر كود",
            desc: "نفرّق بين العَرَض الظاهر والسبب الحقيقي، ونضع وصفةً معماريةً واضحة النطاق والتكلفة قبل بدء التنفيذ."
          },
          {
            number: "03",
            title: "ابتكار العلاج وبناؤه على دفعات",
            desc: "نطوّر المنظومة—تطبيقاً، ويب، أو نقطة بيع—بنسخ تجريبية مستمرة تتيح لك اختبار الدواء على أرض الواقع خطوة بخطوة."
          },
          {
            number: "04",
            title: "التشغيل المستقر والتعافي المستمر",
            desc: "ننشر الحل على خوادم مؤمّنة وندعم فريقك بعد الإطلاق لضمان ثبات الأداء وتوسّع المنظومة مع نمو شركتك."
          }
        ],
        comparison: {
          tag: "لماذا نصمّم علاجك كمنظومة SaaS سحابية؟",
          title: "الفرق بين التسكين المؤقت والعلاج السحابي الجذري",
          subtitle:
            "سواء أردت بيع نظامك باشتراكات للعملاء أو توحيد فروع شركتك، فإن بناء الحل بنمط SaaS يمنح عملك مناعةً وتوسعاً لا توفرها البرامج التقليدية.",
          legacy_title: "البرمجيات التقليدية المعزولة",
          legacy_items: [
            "محصورة بجهاز واحد وتنقطع بمجرد تعطّله أو بعدك عن المكتب.",
            "بيانات متناثرة بين الفروع تتطلب تجميعاً يدوياً عرضةً للأخطاء.",
            "صعوبة بيعها كمنتج اشتراكي أو منح صلاحيات معزولة لكل عميل.",
            "كل تعديل أو تحديث يحتاج تثبيتاً يدوياً ووقفاً للعمل."
          ],
          aalij_title: "علاج عالِج بنظام SaaS",
          aalij_items: [
            "وصول آمن وفوري من الجوال والديسكتوب والمتصفح ببيانات متزامنة.",
            "عزلٌ تام (Multi-Tenant) يحفظ بيانات وصلاحيات كل فرع أو مشترك.",
            "جاهزة لتوليد عائد متكرر عبر خطط اشتراك مرنة وإدارة مركزية.",
            "تحديثات مركزيّة فورية تصلك دون توقّف العمليات الميدانية."
          ],
          cta_btn: "استشرنا لبناء منظومة SaaS الخاصة بك"
        }
      },
      projects: {
        badge: "سِجل الحالات المُعالَجة • 10 ملفات ميدانية",
        title: "مشاريع حقيقية بدأت بمشكلةٍ مؤرّقة وانتهت بعلاجٍ مستقر",
        subtitle:
          "في كل حالة أدناه، نشرح كيف رصد فريقنا الخلل التشغيلي الخفي، وكيف شخّصه وابتكر له الحل البرمجي المناسب.",
        privacy_banner:
          "حفاظاً على سرية أعمال شركائنا (NDA)، أخفينا في هذا السجل الأسماء التجارية والروابط الخاصة ومخططات قواعد البيانات الداخلية، واقتصرنا على توثيق المشكلة والعلاج والأثر.",
        filters: {
          all: "جميع الحالات",
          mobile: "تطبيقات الجوال",
          saas: "الويب والأنظمة السحابية",
          pos: "نقاط البيع والعتاد"
        },
        labels: {
          symptom: "كيف اكتشفنا المشكلة (العَرَض)",
          diagnosis: "التشخيص الجذري",
          cure: "العلاج المُبتكَر",
          impact: "الأثر بعد العلاج",
          capabilities: "أدوات العلاج الهندسية"
        },
        privacy_tag: "خصوصية العميل محفوظة • NDA",
        screens_count: "{count} شاشات موثّقة",
        open_case: "قراءة ملف التشخيص",
        request_similar: "اطلب علاجاً مشابهاً",
        modal: {
          close: "إغلاق الملف",
          prev: "السابق",
          next: "التالي",
          slide_info: "شاشة {current} من {total}",
          nda_note: "مخطط هندسي تجريدي يحفظ سرية بيانات العميل وبنيته الداخلية.",
          cta_prompt: "هل يواجه مشروعك أعراضاً مشابهة لهذه الحالة؟",
          cta_btn: "اطلب تشخيصاً لحالتك"
        }
      },
      services: {
        badge: "قدرات الفريق الهندسي",
        title: "أربعة مساراتٍ علاجية تحت سقفٍ واحد",
        subtitle:
          "بدلاً من تشتيت مشروعك بين مصمم ومبرمج ومدير خوادم منفصلين، يجمع فريق عالِج التخصصات الأربع في خط إنتاج واحد متناغم.",
        pain_label: "العِلّة التي نعالجها:",
        deliverable_label: "العلاج المُسلَّم:",
        items: [
          {
            number: "01",
            icon: "Server",
            title: "المنصات السحابية والأنظمة متعددة المستأجرين (SaaS)",
            painSolved: "تشتّت الفروع، غياب الرقابة المركزية، أو صعوبة تحويل الفكرة إلى منتج اشتراكي.",
            desc: "نهندس منصات ويب ولوحات تحكم عالية الاعتمادية تفصل بيانات كل عميل أو فرع، مع إدارة دقيقة للصلاحيات والاشتراكات والتقارير الفورية.",
            deliverable: "منصة سحابية متكاملة (لوحة إدارة + API + عزل بيانات المشتركين)",
            tags: ["SaaS Multi-Tenant", "Go / Laravel", "React", "PostgreSQL / MySQL"]
          },
          {
            number: "02",
            icon: "Smartphone",
            title: "تطبيقات الجوال والديسكتوب عبر Flutter",
            painSolved: "تضاعف تكلفة بناء نسختين منفصلتين أو بطء الواجهات وضياع البيانات عند ضعف الشبكة.",
            desc: "نطوّر تطبيقات سريعة لـ iOS و Android و Windows من شيفرة موحّدة مصممة للغة العربية أولاً، مع تخزين محلي ومزامنة تلقائية.",
            deliverable: "تطبيقات جاهزة للنشر على المتاجر + واجهات ديسكتوب عملية",
            tags: ["Flutter", "iOS & Android", "Desktop", "Offline SQLite", "RTL Native"]
          },
          {
            number: "03",
            icon: "Printer",
            title: "نقاط البيع الذكية وجسور الطباعة الصامتة",
            painSolved: "طوابير الكاشير البطيئة، نوافذ طباعة المتصفح المزعجة، وتوقّف المحلات عند انقطاع الإنترنت.",
            desc: "نصمّم أنظمة كاشير ومطبخ لمسية تتصل مباشرة بالطابعات الحرارية وقارئات الباركود عبر جسور برمجية تطبع الفاتورة بصمت خلال أجزاء من الثانية.",
            deliverable: "كاشير مستقر يعمل دون نت + طباعة حرارية صامتة ومؤتمتة",
            tags: ["Offline-First POS", "Silent Print Bridge", "ESC/POS", "KDS & Barcode"]
          },
          {
            number: "04",
            icon: "Cloud",
            title: "الخوادم السحابية واستقرار الإنتاج (DevOps)",
            painSolved: "سقوط الأنظمة تحت الضغط، ضياع النسخ الاحتياطية، أو تعقيد إطلاق التحديثات الأمنية.",
            desc: "نجهّز خوادم Linux VPS مؤمّنة وحاويات Docker مع نشر آلي وشهادات تشفير ونسخ احتياطي مجدول يعمل في صمت على مدار الساعة.",
            deliverable: "بيئة إنتاج صلبة ومراقَبة جاهزة لاستقبال المستخدمين",
            tags: ["Linux VPS", "Docker", "Coolify CI/CD", "SSL & Backups"]
          }
        ]
      },
      contact: {
        badge: "عيادة التشخيص الأولي",
        title: "صفْ لنا الأعراض… وسنعود إليك بالتشخيص وخطة العلاج",
        subtitle:
          "تواصل مباشرة مع فريق عالِج دون وسطاء. شاركنا التحدي الذي يواجه عملك أو الفكرة التي تريد بناءها لنقدّم لك تصوراً هندسياً واضحاً.",
        channels_title: "قنوات التواصل مع الفريق",
        channels_desc: "اختر القناة الأسرع لك للوصول المباشر إلى فريق الهندسة في عالِج:",
        channel_whatsapp_title: "واتساب فريق عالِج",
        channel_email_title: "البريد الإلكتروني الرسمي",
        channel_linkedin_title: "LinkedIn • الملف الهندسي",
        channel_github_title: "GitHub • المستودعات التقنية",
        nda_guarantee:
          "نلتزم بسرية أفكارك وبيانات مؤسستك منذ الرسالة الأولى (NDA) — ولا نشارك تفاصيل أي مشروع دون إذن خطي.",
        form_title: "بطاقة التشخيص الأولي",
        form_desc: "أكمل الحقول الأساسية لنجهّز ملفك المبدئي ونرسله مباشرة عبر القناة التي تفضّلها.",
        name_label: "الاسم أو اسم المؤسسة *",
        name_placeholder: "مثال: شركة الأفق للتجارة",
        channel_label: "طريقة الرد المفضلة",
        channel_whatsapp: "واتساب",
        channel_email: "بريد إلكتروني",
        contact_value_whatsapp_label: "رقم الواتساب للتواصل (اختياري)",
        contact_value_whatsapp_placeholder: "+963 9XX XXX XXX",
        contact_value_email_label: "بريدك الإلكتروني (اختياري)",
        contact_value_email_placeholder: "name@company.com",
        service_label: "طبيعة المسار المطلوب",
        service_options: {
          saas: "منظومة سحابية متكاملة (SaaS)",
          mobile: "تطبيق جوال أو ديسكتوب (Flutter)",
          web: "منصة ويب / لوحة تحكم / API",
          pos: "نظام نقاط بيع (POS) وطباعة صامتة",
          cloud: "تهيئة خوادم سحابية واستقرار الإنتاج"
        },
        ref_label: "حالة مشابهة من السجل (اختياري)",
        ref_placeholder: "اختر حالة مرجعية إن وُجدت...",
        notes_label: "وصف المشكلة أو الفكرة المطلوبة *",
        notes_placeholder: "ما المشكلة التي تتكرر في عملك اليوم؟ أو ما النظام الذي ترغب بابتكاره؟",
        btn_whatsapp: "إرسال التشخيص عبر واتساب",
        btn_email: "إرسال التشخيص عبر البريد",
        validation_error: "يرجى كتابة الاسم ووصف مختصر للمشكلة أو المشروع قبل الإرسال.",
        dispatched_notice: "تم تجهيز بطاقة التشخيص وفتح قناة التواصل المختارة بنجاح.",
        ref_attached_label: "حالة مرجعية مرفقة:"
      },
      footer: {
        brand_tag: "فريق عالِج الهندسي — تشخيصٌ دقيق وحلول برمجية تُعالج الجذر لا العَرَض",
        nav_title: "خريطة الموقع",
        rights: "جميع الحقوق محفوظة © {year} فريق عالِج (aalij.dev).",
        motto: "نوجد المرض حيث يعتاده الآخرون، ونبتكر له العلاج الرقمي."
      }
    },

    en: {
      metaTitle: "aalij.dev | Aalij Studio — Diagnose the Root Problem, Engineer the Cure",
      nav: {
        philosophy: "Methodology",
        projects: "Case Files",
        services: "Capabilities",
        contact: "Start Diagnosis",
        cta: "Book Diagnosis",
        themeLight: "Light Theme",
        themeDark: "Dark Theme"
      },
      hero: {
        kicker: "Aalij Engineering Team • aalij.dev",
        title_line: "We find the hidden flaw in your operations—and engineer its exact digital cure.",
        subtitle:
          "We are a multidisciplinary engineering team. Before writing a single line of code, we inspect where time, accuracy, and revenue leak—diagnosing the root cause to build cloud systems and apps that heal the business, not just patch the symptom.",
        cta_primary: "Request a System Diagnosis",
        cta_secondary: "Explore Treated Case Files",
        lens: {
          header: "Interactive Diagnostic Lens",
          sub: "Select a recurring business symptom to inspect our diagnosis and cure:",
          symptom_label: "Surface Symptom",
          diagnosis_label: "Root Diagnosis",
          cure_label: "Aalij Digital Cure",
          cases: [
            {
              id: "fragmented",
              tab: "Branch Drift",
              symptom: "Each branch runs disconnected spreadsheets; balances clash and discrepancies surface too late.",
              diagnosis: "The flaw isn't staff discipline—it's the lack of a single tenant-isolated ledger with concurrent locking.",
              cure: "We engineer a unified multi-tenant SaaS core with strict branch isolation and atomic balance locks.",
              outcome: "Zero conflicting ledgers across simultaneous desks"
            },
            {
              id: "offline",
              tab: "POS Freeze",
              symptom: "Internet drops during rush hour, freezing checkout terminals and creating customer queues.",
              diagnosis: "The checkout depends blindly on live cloud round-trips instead of an intelligent local-first engine.",
              cure: "We build offline-first POS terminals that bill seamlessly without internet and reconcile safely on reconnect.",
              outcome: "Uninterrupted checkout throughput regardless of connectivity"
            },
            {
              id: "manual",
              tab: "Order Chaos",
              symptom: "Orders arrive via scattered messages and paper slips, delaying printers and losing delivery locations.",
              diagnosis: "No unified pipeline connects the customer app, dispatch map, warehouse, and thermal printer.",
              cure: "We unify mobile apps, dispatch portals, and silent cloud-printing bridges into one zero-friction flow.",
              outcome: "Faster fulfillment with manual handoffs eliminated"
            }
          ]
        },
        manifesto: {
          quote: "Code is never the goal—it is a precision cure tailored to the root ailment. We spot friction others treat as normal and engineer systems built to last.",
          tag: "Aalij Engineering Charter"
        },
        pillars: [
          { value: "10+", label: "Operational systems treated in production" },
          { value: "360°", label: "One unified team: UX, apps, backend, cloud" },
          { value: "SaaS", label: "Cloud architecture built for scale & subscriptions" },
          { value: "NDA", label: "Strict protection of client identity & schemas" }
        ]
      },
      philosophy: {
        badge: "Aalij Methodology • From Symptom to Cure",
        title: "Every operational bottleneck has a visible symptom and a hidden root. We cure the root.",
        subtitle:
          "Off-the-shelf software forces your team to work around broken workflows. At Aalij, we diagnose how your operation actually runs and craft software that fits seamlessly.",
        stages: [
          {
            number: "01",
            title: "Spot the Friction Others Normalize",
            desc: "We shadow your actual workflow to uncover silent bottlenecks draining staff hours, inventory, and margin."
          },
          {
            number: "02",
            title: "Root-Cause Diagnosis Before Code",
            desc: "We separate surface symptoms from architectural flaws, locking in a transparent scope and plan upfront."
          },
          {
            number: "03",
            title: "Iterative Cure & Live Calibration",
            desc: "We ship working builds in steady milestones so your team tests the cure in real workflows early."
          },
          {
            number: "04",
            title: "Hardened Launch & Ongoing Care",
            desc: "We deploy onto resilient cloud infrastructure with automated backups and continuous post-launch support."
          }
        ],
        comparison: {
          tag: "Why We Architect Your Cure as a SaaS",
          title: "Temporary Patches vs. Cloud-Native SaaS Healing",
          subtitle:
            "Whether you plan to sell subscriptions or unify your own branches, SaaS architecture gives your business immunity and scale that isolated software cannot match.",
          legacy_title: "Isolated Legacy Software",
          legacy_items: [
            "Locked to a single machine—halted whenever hardware fails.",
            "Fragmented branch records requiring error-prone manual merges.",
            "Impossible to monetize cleanly through isolated client subscriptions.",
            "Every update demands manual installs and operational downtime."
          ],
          aalij_title: "Aalij SaaS Architecture",
          aalij_items: [
            "Instant, synced access across mobile, desktop, and browser.",
            "Strict multi-tenant isolation protecting every branch or subscriber.",
            "Built-in readiness for recurring plans, tiers, and central control.",
            "One-click cloud updates deployed silently without stopping work."
          ],
          cta_btn: "Consult Our Team on Your SaaS"
        }
      },
      projects: {
        badge: "Treated Case Files • 10 Production Systems",
        title: "Real Systems Born from Concrete Pains—Delivered as Dependable Cures",
        subtitle:
          "Each file documents how our team uncovered the underlying operational bottleneck, diagnosed its root cause, and engineered the lasting solution.",
        privacy_banner:
          "To honor our partners' confidentiality (NDA), commercial names, private live domains, and internal database schemas are intentionally anonymized—preserving only the operational diagnosis, architecture, and outcome.",
        filters: {
          all: "All Cases",
          mobile: "Mobile Apps",
          saas: "Web & Cloud SaaS",
          pos: "POS & Hardware"
        },
        labels: {
          symptom: "How We Spotted the Problem (Symptom)",
          diagnosis: "Root-Cause Diagnosis",
          cure: "Engineered Cure",
          impact: "Post-Treatment Impact",
          capabilities: "Engineering Stack"
        },
        privacy_tag: "Client Privacy Protected • NDA",
        screens_count: "{count} Verified Screens",
        open_case: "Read Full Case File",
        request_similar: "Request Similar Cure",
        modal: {
          close: "Close Case File",
          prev: "Previous",
          next: "Next",
          slide_info: "Screen {current} of {total}",
          nda_note: "Abstracted architectural schematic protecting client identity and internal structure.",
          cta_prompt: "Facing a similar operational bottleneck?",
          cta_btn: "Request a Diagnosis"
        }
      },
      services: {
        badge: "Team Capabilities",
        title: "Four Engineering Tracks Under One Roof",
        subtitle:
          "No fragmented freelancers or handoff gaps—Aalij unites product analysis, mobile/web engineering, hardware bridges, and cloud DevOps into one cohesive team.",
        pain_label: "Ailment We Cure:",
        deliverable_label: "Delivered Cure:",
        items: [
          {
            number: "01",
            icon: "Server",
            title: "Multi-Tenant SaaS & Cloud Platforms",
            painSolved: "Disconnected branches, blind spots in reporting, or inability to monetize via subscriptions.",
            desc: "We architect resilient web platforms and admin portals with strict tenant isolation, granular role permissions, and real-time analytics.",
            deliverable: "Complete SaaS ecosystem (Dashboard + API + Tenant Isolation)",
            tags: ["SaaS Multi-Tenant", "Go / Laravel", "React", "PostgreSQL / MySQL"]
          },
          {
            number: "02",
            icon: "Smartphone",
            title: "Cross-Platform Mobile & Desktop Apps (Flutter)",
            painSolved: "Doubled costs maintaining separate native codebases or sluggish interfaces on weak networks.",
            desc: "We craft responsive iOS, Android, and Windows apps from a unified codebase with native RTL/LTR polish and offline local caching.",
            deliverable: "Store-ready mobile apps + high-speed desktop terminals",
            tags: ["Flutter", "iOS & Android", "Desktop", "Offline SQLite", "RTL/LTR"]
          },
          {
            number: "03",
            icon: "Printer",
            title: "Offline-First POS & Silent Print Bridges",
            painSolved: "Checkout bottlenecks, intrusive browser print dialogs, and halted sales when internet drops.",
            desc: "We build touch-friendly cashier and kitchen systems paired with local background bridges for instant, silent thermal receipt printing.",
            deliverable: "Zero-downtime offline cashier + silent thermal printing",
            tags: ["Offline-First POS", "Silent Print Bridge", "ESC/POS", "KDS & Barcode"]
          },
          {
            number: "04",
            icon: "Cloud",
            title: "Cloud Infrastructure & Production DevOps",
            painSolved: "Servers crashing under peak load, lost backups, or risky manual deployments.",
            desc: "We harden Linux VPS nodes, containerize workloads with Docker, automate CI/CD pipelines, and enforce encrypted daily backups.",
            deliverable: "Hardened 24/7 production environment ready for scale",
            tags: ["Linux VPS", "Docker", "Coolify CI/CD", "SSL & Backups"]
          }
        ]
      },
      contact: {
        badge: "Initial Diagnosis Desk",
        title: "Describe the Symptoms—We'll Return with a Diagnosis & Cure Plan",
        subtitle:
          "Connect directly with the Aalij engineering team. Share your operational bottleneck or product vision, and we will respond with a clear architectural roadmap.",
        channels_title: "Direct Team Channels",
        channels_desc: "Reach our engineering team through your preferred channel:",
        channel_whatsapp_title: "Aalij Team WhatsApp",
        channel_email_title: "Official Studio Email",
        channel_linkedin_title: "LinkedIn • Engineering Profile",
        channel_github_title: "GitHub • Technical Repositories",
        nda_guarantee:
          "Your business concepts and operational details stay strictly confidential (NDA) from the very first message.",
        form_title: "Initial Diagnosis Card",
        form_desc: "Complete the required fields to generate and send a structured brief to our team.",
        name_label: "Your Name or Organization *",
        name_placeholder: "e.g., Horizon Trading Co.",
        channel_label: "Preferred Reply Channel",
        channel_whatsapp: "WhatsApp",
        channel_email: "Email",
        contact_value_whatsapp_label: "Your WhatsApp Number (Optional)",
        contact_value_whatsapp_placeholder: "+963 9XX XXX XXX",
        contact_value_email_label: "Your Email Address (Optional)",
        contact_value_email_placeholder: "name@company.com",
        service_label: "Primary Cure Track",
        service_options: {
          saas: "Custom Cloud SaaS Platform",
          mobile: "Mobile / Desktop App (Flutter)",
          web: "Web Platform / Admin Portal / API",
          pos: "Offline POS & Silent Printing",
          cloud: "Cloud Infrastructure & DevOps"
        },
        ref_label: "Similar Case from Our Record (Optional)",
        ref_placeholder: "Select a reference case if applicable...",
        notes_label: "Describe the Problem or Vision *",
        notes_placeholder: "What friction keeps recurring in your workflow, or what system do you need built?",
        btn_whatsapp: "Send Brief via WhatsApp",
        btn_email: "Send Brief via Email",
        validation_error: "Please enter your name/organization and a brief description before sending.",
        dispatched_notice: "Your diagnosis brief has been prepared and opened in your selected channel.",
        ref_attached_label: "Attached reference case:"
      },
      footer: {
        brand_tag: "Aalij Studio — Precision systems diagnosis and digital cures that heal the root cause",
        nav_title: "Navigation",
        rights: "All rights reserved © {year} Aalij Engineering Team (aalij.dev).",
        motto: "We find the ailment others normalize, and engineer its lasting cure."
      }
    }
  },

  projects: [
    {
      id: "delivery-app",
      caseNumber: "01",
      category: "mobile",
      categories: ["mobile", "saas"],
      visualType: "logistics",
      isPrivateClient: true,
      sector: {
        ar: "اللوجستيات والتوصيل",
        en: "Logistics & Delivery"
      },
      title: {
        ar: "منظومة توصيل وطلبات متعددة المتاجر",
        en: "Multi-Merchant Delivery & Dispatch Ecosystem"
      },
      scopeTag: {
        ar: "تطبيق عملاء + تطبيق سائقين + لوحة توزيع مركزية",
        en: "Customer App + Courier App + Central Dispatch"
      },
      symptom: {
        ar: "تأخير متكرر في وصول الطلبات وشكاوى مستمرة من ضياع عناوين الزبائن وتقدير أجور التوصيل عشوائياً.",
        en: "Frequent late deliveries, lost customer addresses, and inconsistent manual delivery fee quotes."
      },
      diagnosis: {
        ar: "تشتّت الاتصال بين المتجر والعميل والسائق عبر رسائل هاتفية غير موثّقة، مع غياب تسعير جغرافي موحّد.",
        en: "Fragmented phone/chat handoffs between merchants, clients, and couriers with zero distance-based pricing rules."
      },
      cure: {
        ar: "بنينا 3 تطبيقات مترابطة بنواة برمجية موحّدة (تطبيق عملاء لنظامي الهاتف + تطبيق سائقين) مدعومة بتحديد المواقع على الخريطة وتسعير تلقائي حسب المسافة.",
        en: "Engineered linked customer and courier mobile apps sharing a unified core module, interactive map pinning, and automated distance-based fee calculation."
      },
      impact: {
        ar: "تحوّل استقبال الطلبات وتوجيه السائقين إلى دورة رقمية متزامنة لحظياً من لحظة الطلب حتى التسليم.",
        en: "Unified ordering and courier dispatch into one live-tracked pipeline from checkout to doorstep delivery."
      },
      capabilities: ["Flutter", "iOS & Android", "Maps & Geolocation", "Real-Time Push", "REST API"],
      screenshots: []
    },
    {
      id: "print-erp",
      caseNumber: "02",
      category: "pos",
      categories: ["pos", "saas"],
      visualType: "silent-print",
      isPrivateClient: true,
      sector: {
        ar: "مراكز الطباعة والقرطاسية",
        en: "Print & Stationery Centers"
      },
      title: {
        ar: "منظومة إدارة مراكز الطباعة والطباعة الصامتة",
        en: "Print Workshop ERP & Silent Cloud Printing"
      },
      scopeTag: {
        ar: "نظام ERP سحابي + جسر طباعة صامت بالعتاد",
        en: "Cloud ERP + Local Silent Print Bridge"
      },
      symptom: {
        ar: "ازدحام حاد عند الكاشير أوقات الذروة، وتسرّب في حسابات الورق والأحبار ونسب المؤلفين ومحافظ العملاء.",
        en: "Severe counter bottlenecks during peak hours alongside untracked paper/ink waste and royalty accounting errors."
      },
      diagnosis: {
        ar: "السبب الحقيقي كان نافذة الطباعة اليدوية في المتصفح التي تجبر الموظف على 4 نقرات لكل فاتورة، مع فصل تام بين المخزون وورشة الطباعة.",
        en: "Browser print dialogs forced 4 manual clicks per order while inventory, wallets, and print workshop queues operated in silos."
      },
      cure: {
        ar: "طوّرنا منظومة ERP مترابطة مع جسر محلي خفيف يستقبل أوامر السحابة ويوجهها مباشرة إلى الطابعات بصمت تام ودون أي نافذة حوار.",
        en: "Built an integrated modular ERP paired with a local print daemon that routes cloud orders directly to physical printers with zero manual prompts."
      },
      impact: {
        ar: "اختفاء نوافذ الطباعة اليدوية بالكامل، وتسريع خدمة الزبائن وضبط جرد المواد والحسابات في سجل تدقيق دقيق.",
        en: "Eliminated print dialog delays, accelerated front-counter checkout, and automated material consumption and ledger audits."
      },
      capabilities: ["Laravel & Livewire", "Python Print Bridge", "Linux CUPS", "MySQL", "POS & Inventory"],
      screenshots: []
    },
    {
      id: "fintech-exchange",
      caseNumber: "03",
      category: "mobile",
      categories: ["mobile", "saas"],
      visualType: "fintech-shield",
      isPrivateClient: true,
      sector: {
        ar: "التقنية المالية والتحويلات",
        en: "FinTech & Currency Exchange"
      },
      title: {
        ar: "منصة وساطة وصرافة رقمية عالية الأمان",
        en: "High-Security Digital Exchange & Remittance Platform"
      },
      scopeTag: {
        ar: "تطبيق عملاء + لوحة إدارة فورية + نواة API محصّنة",
        en: "Mobile App + Real-Time Admin Portal + Hardened API"
      },
      symptom: {
        ar: "تردّد العملاء في إرسال طلبات التحويل بسبب تعقيد رفع الإيصالات يدوياً، وتخوّف الإدارة من تأخر تحديث الأسعار.",
        en: "Clients struggled with multi-step receipt uploads while staff risked quoting stale rates during volatile market swings."
      },
      diagnosis: {
        ar: "ثقل مسار إرفاق إيصالات الدفع، وغياب قناة تحديث لحظية بين لوحة الموظفين وتطبيق العميل مع حاجة لتحصين المعاملات.",
        en: "Friction-heavy file pickers, non-live rate propagation, and insufficient request integrity checks on mobile endpoints."
      },
      cure: {
        ar: "بنَينا منظومة ثلاثية تلتقط الإيصالات تلقائياً عبر مشاركة النظام، وتحدّث الأسعار لحظياً أمام الموظفين ضمن طبقات تحقق وتشفير مشددة.",
        en: "Engineered a 3-tier platform with instant OS share-intent receipt capture, real-time WebSocket rate feeds, and hardened transaction verification."
      },
      impact: {
        ar: "تقليص خطوات إنشاء الطلب وإرفاق الإيصال إلى ثوانٍ، مع موثوقية أمنية عالية وحسابات متطابقة لحظياً.",
        en: "Cut order submission down to seconds while guaranteeing real-time rate sync and banking-grade transaction integrity."
      },
      capabilities: ["Flutter", "React Portal", "Laravel API", "Real-Time Events", "Biometric Security"],
      screenshots: []
    },
    {
      id: "offline-pos",
      caseNumber: "04",
      category: "pos",
      categories: ["pos", "mobile"],
      visualType: "offline-sync",
      isPrivateClient: true,
      sector: {
        ar: "الضيافة والبيع بالتجزئة",
        en: "Hospitality & Retail"
      },
      title: {
        ar: "نظام نقاط بيع يعمل دون إنترنت لقطاع الضيافة",
        en: "Zero-Downtime Offline-First Hospitality POS"
      },
      scopeTag: {
        ar: "كاشير لمسي يعمل محلياً 100% + مزامنة سحابية ذكية",
        en: "100% Local Touchscreen POS + Conflict-Aware Sync"
      },
      symptom: {
        ar: "توقّف البيع والفوترة تماماً عند أي تذبذب في شبكة الإنترنت، وصعوبة استخدام الواجهات التقليدية على شاشات اللمس.",
        en: "Sales ground to a halt during internet dropouts while cluttered desktop UIs slowed touchscreen cashiers."
      },
      diagnosis: {
        ar: "اعتماد الأنظمة السابقة على السحابة كشرط لتسجيل كل فاتورة، دون محرك تخزين محلي يدير الحالة الصامتة.",
        en: "Prior tools blocked every receipt on a live server response instead of maintaining an authoritative local database."
      },
      cure: {
        ar: "ابتكرنا كاشير عربي لمسي بقاعدة بيانات محلية مدمجة تعمل دون إنترنت بالكامل، مع محرك مزامنة يعالج التعارضات آلياً في الخلفية.",
        en: "Designed a clean Arabic touch POS backed by an embedded local SQL engine and an automatic conflict-resolving background sync worker."
      },
      impact: {
        ar: "استمرارية بيع صفرية التوقف في ساعات الذروة مع تطابق كامل للمبيعات على السحابة فور عودة الاتصال.",
        en: "Delivered uninterrupted peak-hour checkout throughput with clean cloud reconciliation whenever connectivity returns."
      },
      capabilities: ["Flutter 3.8+", "BLoC Architecture", "Drift SQLite", "Offline Sync Engine", "Thermal POS"],
      screenshots: []
    },
    {
      id: "multi-desk-saas",
      caseNumber: "05",
      category: "saas",
      categories: ["saas"],
      visualType: "multi-tenant",
      isPrivateClient: true,
      sector: {
        ar: "الخدمات المالية والمحاسبية",
        en: "Financial Services & Ledgers"
      },
      title: {
        ar: "منصة سحابية متعددة المكاتب لإدارة الصرافة والذمم",
        en: "Multi-Tenant SaaS for Financial Desks & Debt Ledgers"
      },
      scopeTag: {
        ar: "منصة SaaS متعددة المستأجرين بعزل تام للبيانات",
        en: "Multi-Tenant Financial SaaS with Atomic Locking"
      },
      symptom: {
        ar: "مخاطر تضارب الأرصدة عند تسجيل حوالتين في اللحظة نفسها، وصعوبة تشغيل عدة مكاتب مستقلة داخل منصة واحدة.",
        en: "Balance discrepancies under simultaneous ledger entries and risk of cross-office data overlap in shared deployments."
      },
      diagnosis: {
        ar: "غياب آليات القفل الذري للعمليات المتزامنة (Race Conditions) وافتقار البنية لعزلٍ حقيقي لكل مكتب على مستوى قاعدة البيانات.",
        en: "Missing concurrency locks on balance mutations and lack of strict tenant-level isolation at the data layer."
      },
      cure: {
        ar: "طوّرنا خلفية متزامنة بلغة Go مع عزلٍ كامل لبيانات كل مكتب في PostgreSQL وقفل فوري عبر Redis لحماية كل قيد محاسبي.",
        en: "Engineered a concurrent Go backend enforcing strict PostgreSQL tenant isolation paired with Redis distributed locks for ACID ledger safety."
      },
      impact: {
        ar: "دقة محاسبية صارمة تمنع الأخطاء المزدوجة وتتيح توسّع المنصة لعشرات المكاتب المستقلة بثقة.",
        en: "Guaranteed rock-solid ledger accuracy across concurrent transactions, enabling safe scaling across independent offices."
      },
      capabilities: ["Go (Golang)", "React & Vite", "PostgreSQL", "Redis Locking", "Docker"],
      screenshots: []
    },
    {
      id: "smart-nutrition",
      caseNumber: "06",
      category: "mobile",
      categories: ["mobile", "saas"],
      visualType: "nutrition-hub",
      isPrivateClient: true,
      sector: {
        ar: "الصحة والتغذية والاشتراكات",
        en: "Health, Wellness & Subscriptions"
      },
      title: {
        ar: "منصة تغذية ذكية واشتراكات وجبات صحية",
        en: "Smart Nutrition & Healthy Meal Subscription Platform"
      },
      scopeTag: {
        ar: "تطبيق اشتراكات + متابعة أخصائيين + تحديات تفاعلية",
        en: "Subscription App + Specialist Portal + AI Guidance"
      },
      symptom: {
        ar: "انقطاع التزام المشتركين بعد الأسبوع الأول بسبب تشتّتهم بين تطبيق طلب طعام وملف حمية منفصل ومحادثات متفرقة.",
        en: "High subscriber churn as users bounced between meal delivery apps, static diet PDFs, and scattered chat threads."
      },
      diagnosis: {
        ar: "التجربة كانت مجزّأة بلا حلقة تحفيز ومتابعة تربط الوجبة اليومية بالهدف الصحي والمكافأة الفورية.",
        en: "Disconnected user journeys lacked an integrated loop connecting daily meals, specialist guidance, and habit rewards."
      },
      cure: {
        ar: "وحّدنا التجربة في تطبيقٍ واحد يجمع طلب الوجبات، الطهاة، أخصائيي التغذية، المحفظة، التحديات الذكية، ومساعدة التغذية بالذكاء الاصطناعي.",
        en: "Unified healthy meal ordering, chef & nutritionist discovery, digital wallets, interactive challenges, and AI nutrition tools in one app."
      },
      impact: {
        ar: "رفع معدل استمرارية العملاء عبر التحديات اليومية وتسهيل إدارة الاشتراكات الصحية من نقطة واحدة.",
        en: "Boosted customer retention through gamified wellness challenges and seamless subscription management."
      },
      capabilities: ["Flutter", "AI Assistance", "Firebase", "Digital Wallet", "Order Tracking"],
      screenshots: []
    },
    {
      id: "car-inspection",
      caseNumber: "07",
      category: "saas",
      categories: ["mobile", "saas"],
      visualType: "screenshots",
      isPrivateClient: false,
      sector: {
        ar: "مراكز الفحص الفني للسيارات",
        en: "Automotive Inspection Centers"
      },
      title: {
        ar: "منصة الفحص الفني الرقمي للمركبات وإصدار التقارير",
        en: "Digital Vehicle Inspection SaaS & Certified PDF Reports"
      },
      scopeTag: {
        ar: "منصة ويب SaaS + تطبيق فاحصين + توليد تقارير PDF",
        en: "SaaS Web Platform + Inspector App + Certified PDF"
      },
      symptom: {
        ar: "اعتماد مراكز الفحص على استمارات ورقية بطيئة وأخطاء في توثيق صدمات الهيكل ونتائج قوة المحرك قبل تسليم التقرير.",
        en: "Inspection centers relied on slow paper checklists with inconsistent body damage notes and delayed final reports."
      },
      diagnosis: {
        ar: "غياب أداة بصرية تفاعلية لتعليم أجزاء السيارة ميدانياً، وتكرار إعادة كتابة أكثر من 126 بنداً في كل مركبة.",
        en: "Lack of an interactive visual body diagram and repetitive manual entry across 126+ vehicle inspection checkpoints."
      },
      cure: {
        ar: "ابتكرنا منصة فحص متكاملة تضم مخطط هيكل تفاعلي للسمكرة والدهان، عداد فحص قوة المحرك (Dyno)، محرر قوالب مرن، وتصدير PDF فوري.",
        en: "Engineered a complete inspection SaaS with an interactive exterior body/paint diagram, live Dyno horsepower gauge, dynamic template builder, and instant PDF export."
      },
      impact: {
        ar: "تحويل الفحص الكامل من الأوراق إلى مسار رقمي منظم بأرشفة سحابية وتقرير فني موثّق خلال دقائق.",
        en: "Transformed paper inspections into a structured 126+ checkpoint digital workflow delivering print-ready certificates in minutes."
      },
      capabilities: ["Go (Golang)", "React PWA", "Flutter", "Dynamic PDF Engine", "Interactive SVG"],
      screenshots: [
        {
          src: "/images/projects/car-inspection/body_inspection.png",
          caption: {
            ar: "مخطط فحص الهيكل الخارجي والدهان التفاعلي لتوثيق حالة كل جزء من المركبة بدقة",
            en: "Interactive exterior body & paint inspection diagram for pinpointing every vehicle panel"
          }
        },
        {
          src: "/images/projects/car-inspection/dyno_inspection.png",
          caption: {
            ar: "وحدة قياس قوة المحرك (Dyno Test) مع مقارنة القوة المقاسة بقوة المصنع الأصلية",
            en: "Dyno engine horsepower module comparing measured output against factory baseline"
          }
        },
        {
          src: "/images/projects/car-inspection/templates_builder.png",
          caption: {
            ar: "محرر القوالب الديناميكي لتخصيص باقات الفحص والبنود والخيارات المتعددة بمرونة تامة",
            en: "Dynamic inspection template builder for configuring custom packages and checkpoints"
          }
        }
      ]
    },
    {
      id: "arabic-commerce",
      caseNumber: "08",
      category: "mobile",
      categories: ["mobile"],
      visualType: "commerce-rtl",
      isPrivateClient: true,
      sector: {
        ar: "التجارة الإلكترونية والتجزئة",
        en: "E-Commerce & Retail"
      },
      title: {
        ar: "تطبيق تجارة إلكترونية عربي عالي الأداء",
        en: "Arabic-First High-Speed Mobile Commerce App"
      },
      scopeTag: {
        ar: "تطبيق تسوّق حديث بـ Flutter ومعمارية نظيفة",
        en: "Modern Flutter Storefront • Clean Architecture"
      },
      symptom: {
        ar: "تسرّب المتسوقين من واجهات الويب البطيئة على الجوال وارتباك اتجاه العناصر عند تعريب قوالب أجنبية جاهزة.",
        en: "Shopper drop-off on sluggish mobile web views and broken visual alignment from poorly localized foreign templates."
      },
      diagnosis: {
        ar: "الواجهات المترجمة سطحياً تُشعر المشتري بعدم الثقة، بينما يسبّب إعادة تحميل الصور كل مرة استهلاكاً وبطئاً واضحاً.",
        en: "Superficially translated LTR layouts eroded user trust while uncached product imagery degraded browsing speed."
      },
      cure: {
        ar: "صمّمنا تطبيق متجر عربي الأصالة من الصفر بمعمارية نظيفة، تخزين ذكي للصور، وحالات تحميل سلسة تهيّئ العين بسلاسة.",
        en: "Crafted an Arabic-native shopping app using Clean Architecture, BLoC state management, smart image caching, and smooth skeleton transitions."
      },
      impact: {
        ar: "تجربة تصفّح خفيفة وموثوقة ترفع ثقة المتسوق وتُجهّز العلامة التجارية لنمو المبيعات عبر الجوال.",
        en: "Delivered a crisp, responsive storefront elevating buyer confidence and mobile checkout readiness."
      },
      capabilities: ["Flutter", "Clean Architecture", "BLoC", "Smart Image Cache", "Arabic RTL"],
      screenshots: []
    },
    {
      id: "loyalty-control",
      caseNumber: "09",
      category: "saas",
      categories: ["saas", "mobile"],
      visualType: "loyalty-audit",
      isPrivateClient: true,
      sector: {
        ar: "تجزئة الاتصالات وبرامج الولاء",
        en: "Telecom Retail & Loyalty"
      },
      title: {
        ar: "منظومة ولاء ومكافآت تفاعلية برقابة مركزية",
        en: "Interactive Retail Loyalty System with Audit Control"
      },
      scopeTag: {
        ar: "تطبيق تفاعلي داخل المتجر + لوحة تحكم ورقابة للموظفين",
        en: "In-Store Interactive App + Audited Admin Control"
      },
      symptom: {
        ar: "رغبة الإدارة في تنشيط مبيعات الصالة بمسابقات وجوائز فورية، مقابل قلق دائم من سحوبات غير مصرح بها أو ضياع الجرد.",
        en: "Management wanted interactive in-store prize engagement but feared unauthorized draws and untracked gift inventory."
      },
      diagnosis: {
        ar: "ترك تحديد الجائزة بيد جهاز العرض أو الموظف يفتح ثغرة للتلاعب؛ الحل يتطلب أن يكون القرار والرصيد بيد الخادم وحده.",
        en: "Client-side prize selection left room for abuse; reward probability and stock deduction had to be enforced server-side."
      },
      cure: {
        ar: "طوّرنا عجلة جوائز تفاعلية مربوطة بخادم مركزي يضبط أرصدة الجوائز وصلاحيات الموظفين ويسجّل كل حركة في سجل تدقيق محمي.",
        en: "Built a custom interactive prize wheel governed by server-side reward pools, employee authentication, and immutable audit logs."
      },
      impact: {
        ar: "ارتفاع تفاعل الزبائن داخل المتجر مع شفافية ورقابة إدارية كاملة على كل مكافأة تُمنح.",
        en: "Boosted in-store customer engagement while giving leadership full transparency and tamper-resistant prize governance."
      },
      capabilities: ["Flutter Custom Canvas", "PHP & MySQL", "Role Audit Trails", "REST API"],
      screenshots: []
    },
    {
      id: "quick-service-pos",
      caseNumber: "10",
      category: "pos",
      categories: ["pos"],
      visualType: "kitchen-pos",
      isPrivateClient: true,
      sector: {
        ar: "المطاعم السريعة والمشروبات",
        en: "Quick-Service Beverage Chains"
      },
      title: {
        ar: "نظام كاشير ومطبخ فوري لسلاسل المشروبات",
        en: "Fast-Counter Cashier & Kitchen Sync for Beverage Chains"
      },
      scopeTag: {
        ar: "تطبيق كاشير متعدد المنصات + إدارة مركزية للمنيو والمخزون",
        en: "Cross-Platform Cashier Terminal + Central Menu Portal"
      },
      symptom: {
        ar: "تأخر تسجيل الطلبات وكثرة أخطاء الإضافات والأحجام أثناء ساعات الازدحام، مع انقطاع الرؤية اليومية لصافي المبيعات.",
        en: "Order mix-ups on sizes and add-ons during rush hours, paired with delayed end-of-day sales visibility."
      },
      diagnosis: {
        ar: "القوائم الورقية أو الأنظمة المعقدة تستهلك وقت الكاشير في البحث بدلاً من تمرير الطلب فوراً لنقطة التحضير.",
        en: "Clunky multi-step menus slowed order entry instead of dispatching clear preparation tickets straight to the bar."
      },
      cure: {
        ar: "بنينا تطبيق كاشير سريع التعلم متصلاً بلوحة إدارة سحابية لضبط الأصناف والأسعار ومتابعة حركة المبيعات اليومية لحظياً.",
        en: "Created an intuitive cross-platform cashier app synced with a cloud management portal for live menu updates and daily reporting."
      },
      impact: {
        ar: "تسريع خدمة الصندوق وتقليص أخطاء التحضير ومنح الإدارة رؤية واضحة لحركة كل صنف يومياً.",
        en: "Sped up front-counter throughput, minimized prep errors, and gave owners clear daily product movement insights."
      },
      capabilities: ["Flutter Desktop", "Laravel & Livewire", "MySQL", "Live Sales Reports"],
      screenshots: []
    }
  ]
};
