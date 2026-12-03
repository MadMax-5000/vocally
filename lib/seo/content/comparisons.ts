import type { Comparison } from "./types";

/**
 * Competitor comparisons.
 *
 * Rules: every competitor statement is a dated, checkable claim about what the vendor
 * publishes about itself — never an accusation or an invented price. Names are used
 * nominatively. When the vendor changes, update `updated` with the comparison.
 */
export const COMPARISONS: Comparison[] = [
  {
    slug: "vapi",
    competitor: "Vapi",
    updated: "2026-12-03",
    copy: {
      en: {
        title: "Anselio vs Vapi: voice API or finished support platform?",
        description:
          "Vapi is a developer API for voice agents. Anselio is a finished multilingual support platform for Moroccan businesses. Compare Darija, +212 numbers, channels and billing.",
        h1: "Anselio vs Vapi",
        intro:
          "Vapi sells the voice layer: you bring telephony, prompts and the product around it. Anselio is the product: one multilingual agent across chat, email, WhatsApp and Moroccan phone calls, with an inbox your team can take over.",
        rows: [
          {
            label: "Darija and Arabic",
            anselio:
              "One agent handles Darija, Modern Standard Arabic, French and English, and answers in the language the customer used.",
            other:
              "Language support depends on the models you wire in. No Moroccan Darija tuning is published.",
          },
          {
            label: "Moroccan phone number",
            anselio:
              "A +212 number is provisioned with the Pro plan and billed in MAD.",
            other:
              "Telephony is bring-your-own. Moroccan numbers and MAD billing are not part of the product.",
          },
          {
            label: "Channels",
            anselio:
              "Chat, email, WhatsApp, Instagram, Messenger, SMS, voice and API in one inbox.",
            other:
              "Voice-first API. Chat channels, knowledge and an agent inbox are yours to build.",
          },
          {
            label: "Who runs it",
            anselio:
              "Non-technical teams configure the agent from a dashboard; no code required.",
            other: "Developers: API keys, webhooks and a backend to host.",
          },
          {
            label: "Billing",
            anselio: "Published monthly plans in MAD, excluding 20% VAT.",
            other: "Usage-based pricing in USD; confirm current rates with Vapi.",
          },
        ],
        chooseOther: [
          "You are building a custom voice product on top of your own telephony.",
          "You already have an engineering team and want raw model and audio control.",
        ],
        chooseAnselio: [
          "You want a working support agent this week, not a voice API.",
          "Your customers write and call in Darija, French or Arabic.",
          "You need a Moroccan number and invoices in MAD.",
        ],
        faq: [
          {
            q: "Is Vapi a replacement for Anselio?",
            a: "Only if you plan to build the support product around it. Vapi provides the voice pipeline; Anselio provides the channels, knowledge, human handoff and billing a support team actually uses.",
          },
          {
            q: "Can I use Anselio with my own telephony?",
            a: "Anselio provisions Moroccan numbers for you on the Pro plan. Custom carrier setups are handled through sales, not the self-serve flow.",
          },
        ],
      },
      fr: {
        title: "Anselio vs Vapi : API vocale ou plateforme support prête à l'emploi ?",
        description:
          "Vapi est une API pour développeurs. Anselio est une plateforme support multilingue pour les entreprises marocaines. Comparez la Darija, les numéros +212, les canaux et la facturation.",
        h1: "Anselio vs Vapi",
        intro:
          "Vapi vend la couche vocale : vous apportez la téléphonie, les prompts et le produit autour. Anselio est le produit : un agent multilingue sur le chat, l'e-mail, WhatsApp et les appels marocains, avec une boîte de réception que votre équipe peut reprendre.",
        rows: [
          {
            label: "Darija et arabe",
            anselio:
              "Un seul agent gère la Darija, l'arabe standard, le français et l'anglais, et répond dans la langue du client.",
            other:
              "Le support des langues dépend des modèles choisis. Aucun réglage Darija n'est publié.",
          },
          {
            label: "Numéro marocain",
            anselio:
              "Un numéro +212 est fourni avec le plan Pro et facturé en MAD.",
            other:
              "La téléphonie est à votre charge. Les numéros marocains et la facturation en MAD ne font pas partie du produit.",
          },
          {
            label: "Canaux",
            anselio:
              "Chat, e-mail, WhatsApp, Instagram, Messenger, SMS, voix et API dans une seule boîte de réception.",
            other:
              "API orientée voix. Les canaux texte, la base de connaissances et la boîte agent sont à construire.",
          },
          {
            label: "Qui l'utilise",
            anselio:
              "Les équipes non techniques configurent l'agent depuis un tableau de bord, sans code.",
            other: "Des développeurs : clés API, webhooks et un backend à héberger.",
          },
          {
            label: "Facturation",
            anselio: "Forfaits mensuels publiés en MAD, hors TVA 20 %.",
            other: "Tarification à l'usage en USD ; vérifiez les tarifs actuels chez Vapi.",
          },
        ],
        chooseOther: [
          "Vous construisez un produit vocal sur mesure au-dessus de votre téléphonie.",
          "Vous avez déjà une équipe technique et voulez le contrôle total du son et des modèles.",
        ],
        chooseAnselio: [
          "Vous voulez un agent opérationnel cette semaine, pas une API.",
          "Vos clients écrivent et appellent en Darija, français ou arabe.",
          "Il vous faut un numéro marocain et des factures en MAD.",
        ],
        faq: [
          {
            q: "Vapi remplace-t-il Anselio ?",
            a: "Seulement si vous comptez construire le produit support autour. Vapi fournit le pipeline vocal ; Anselio fournit les canaux, la connaissance, le transfert humain et la facturation.",
          },
          {
            q: "Puis-je garder ma propre téléphonie ?",
            a: "Anselio fournit des numéros marocains avec le plan Pro. Les montages opérateur sur mesure passent par l'équipe commerciale.",
          },
        ],
      },
      ar: {
        title: "أنسيليو مقابل Vapi: واجهة صوتية أم منصة دعم جاهزة؟",
        description:
          "Vapi واجهة برمجية للمطورين، وأنسيليو منصة دعم متعددة اللغات للشركات المغربية. قارن الدارجة والأرقام المغربية والقنوات والفوترة.",
        h1: "أنسيليو مقابل Vapi",
        intro:
          "تبيع Vapi الطبقة الصوتية، وتوفر أنت الاتصالات والنصوص والمنتج حولها. أنسيليو هو المنتج: وكيل واحد متعدد اللغات على المحادثة والبريد وواتساب والمكالمات المغربية، مع صندوق وارد يمكن لفريقك توليه.",
        rows: [
          {
            label: "الدارجة والعربية",
            anselio:
              "وكيل واحد يتعامل بالدارجة والعربية الفصحى والفرنسية والإنجليزية، ويجيب بلغة العميل.",
            other:
              "دعم اللغات يعتمد على النماذج التي تربطها. لا يوجد ضبط منشور للدارجة المغربية.",
          },
          {
            label: "رقم هاتف مغربي",
            anselio: "يُوفَّر رقم +212 مع خطة Pro وتُصدر الفاتورة بالدرهم.",
            other:
              "الاتصالات مسؤوليتك. الأرقام المغربية والفوترة بالدرهم ليست جزءاً من المنتج.",
          },
          {
            label: "القنوات",
            anselio:
              "المحادثة والبريد وواتساب وإنستغرام وماسنجر والرسائل النصية والصوت وواجهة API في صندوق واحد.",
            other:
              "واجهة صوتية أولاً. قنوات المحادثة وصندوق الوكيل تبنيها بنفسك.",
          },
          {
            label: "من يشغّله",
            anselio: "فرق غير تقنية تضبط الوكيل من لوحة التحكم دون كود.",
            other: "المطورون: مفاتيح API وويب هوك وخادم للاستضافة.",
          },
          {
            label: "الفوترة",
            anselio: "خطط شهرية معلنة بالدرهم المغربي، دون احتساب ضريبة القيمة المضافة 20%.",
            other: "تسعير حسب الاستخدام بالدولار؛ تحقق من الأسعار الحالية لدى Vapi.",
          },
        ],
        chooseOther: [
          "أنت تبني منتجاً صوتياً مخصصاً فوق اتصالاتك.",
          "لديك فريق هندسي وتريد التحكم الكامل في النماذج والصوت.",
        ],
        chooseAnselio: [
          "تريد وكيل دعم يعمل هذا الأسبوع، لا واجهة برمجية.",
          "عملاؤك يكتبون ويتصلون بالدارجة أو الفرنسية أو العربية.",
          "تحتاج رقماً مغربياً وفواتير بالدرهم.",
        ],
        faq: [
          {
            q: "هل Vapi بديل لأنسيليو؟",
            a: "فقط إذا كنت تنوي بناء منتج الدعم حولها. توفر Vapi مسار الصوت، بينما توفر أنسيليو القنوات والمعرفة والتحويل إلى موظف والفوترة.",
          },
          {
            q: "هل يمكنني استخدام اتصالاتي الحالية؟",
            a: "توفر أنسيليو أرقاماً مغربية مع خطة Pro. أما إعدادات المشغل المخصصة فتُعالج عبر فريق المبيعات.",
          },
        ],
      },
    },
  },
  {
    slug: "retell-ai",
    competitor: "Retell AI",
    updated: "2026-12-03",
    copy: {
      en: {
        title: "Anselio vs Retell AI for Moroccan customer support",
        description:
          "Retell AI is a developer platform for voice agents. Anselio is a finished support platform with Darija, Moroccan numbers and a human inbox. Compare the two.",
        h1: "Anselio vs Retell AI",
        intro:
          "Retell AI is builder tooling for voice agents. Anselio is an operational support product: the agent, the channels, the knowledge and the human handoff are already assembled for a Moroccan team.",
        rows: [
          {
            label: "Darija and Arabic",
            anselio:
              "Darija, Modern Standard Arabic, French and English, with replies in the customer's language.",
            other:
              "Multilingual support depends on the chosen models. No Moroccan Darija tuning is published.",
          },
          {
            label: "Moroccan phone number",
            anselio: "Provisioned +212 number on the Pro plan, billed in MAD.",
            other:
              "Global telephony is supported, but +212 provisioning and MAD billing are not published.",
          },
          {
            label: "Beyond voice",
            anselio:
              "The same agent answers chat, email, WhatsApp, Instagram, Messenger and SMS in one inbox.",
            other: "Voice-focused. Other channels and an agent inbox are your build.",
          },
          {
            label: "Billing",
            anselio: "Published monthly plans in MAD, excluding 20% VAT.",
            other: "Usage-based pricing in USD; confirm current rates with Retell AI.",
          },
        ],
        chooseOther: [
          "You want infrastructure and will build the contact-centre product yourself.",
          "Your team already runs its own telephony and deployment pipeline.",
        ],
        chooseAnselio: [
          "You need a support agent, not an SDK.",
          "You want Darija and a Moroccan number handled end to end.",
          "Your team works from a dashboard, not a codebase.",
        ],
        faq: [
          {
            q: "What is the main difference?",
            a: "Retell AI gives developers the voice agent building blocks. Anselio gives a support team the finished channels, knowledge, handoff and billing around an agent.",
          },
          {
            q: "Does Anselio replace a contact-centre platform?",
            a: "It covers AI-first support across chat, email, messaging and voice, with human takeover. Large workforce-management needs are handled through Enterprise.",
          },
        ],
      },
      fr: {
        title: "Anselio vs Retell AI pour le support client marocain",
        description:
          "Retell AI est une plateforme pour développeurs. Anselio est une plateforme support prête à l'emploi avec Darija, numéros marocains et boîte humaine. Comparez.",
        h1: "Anselio vs Retell AI",
        intro:
          "Retell AI fournit des briques pour construire des agents vocaux. Anselio est un produit support opérationnel : l'agent, les canaux, la connaissance et le transfert humain sont déjà assemblés pour une équipe marocaine.",
        rows: [
          {
            label: "Darija et arabe",
            anselio:
              "Darija, arabe standard, français et anglais, avec des réponses dans la langue du client.",
            other:
              "Le multilinguisme dépend des modèles choisis. Aucun réglage Darija n'est publié.",
          },
          {
            label: "Numéro marocain",
            anselio: "Numéro +212 fourni avec le plan Pro, facturé en MAD.",
            other:
              "Téléphonie mondiale prise en charge, mais pas de fourniture +212 publiée ni de facturation en MAD.",
          },
          {
            label: "Au-delà de la voix",
            anselio:
              "Le même agent répond sur le chat, l'e-mail, WhatsApp, Instagram, Messenger et SMS dans une seule boîte.",
            other: "Orienté voix. Les autres canaux et la boîte agent restent à construire.",
          },
          {
            label: "Facturation",
            anselio: "Forfaits mensuels publiés en MAD, hors TVA 20 %.",
            other: "Tarification à l'usage en USD ; vérifiez les tarifs chez Retell AI.",
          },
        ],
        chooseOther: [
          "Vous voulez de l'infrastructure et construirez le produit de centre de contact vous-même.",
          "Votre équipe gère déjà sa téléphonie et son déploiement.",
        ],
        chooseAnselio: [
          "Il vous faut un agent de support, pas un SDK.",
          "Vous voulez la Darija et un numéro marocain de bout en bout.",
          "Votre équipe travaille depuis un tableau de bord, pas un dépôt de code.",
        ],
        faq: [
          {
            q: "Quelle est la différence principale ?",
            a: "Retell AI donne aux développeurs les briques de l'agent vocal. Anselio donne à une équipe support les canaux, la connaissance, le transfert et la facturation autour de l'agent.",
          },
          {
            q: "Anselio remplace-t-il un centre de contact ?",
            a: "Il couvre le support assisté par IA sur le chat, l'e-mail, la messagerie et la voix, avec reprise humaine. Les besoins avancés de planification passent par Enterprise.",
          },
        ],
      },
      ar: {
        title: "أنسيليو مقابل Retell AI لدعم العملاء في المغرب",
        description:
          "Retell AI منصة للمطورين لبناء وكلاء صوتيين، وأنسيليو منصة دعم جاهزة بالدارجة والأرقام المغربية وصندوق بشري. قارن بينهما.",
        h1: "أنسيليو مقابل Retell AI",
        intro:
          "توفر Retell AI أدوات بناء الوكلاء الصوتيين. أنسيليو منتج دعم تشغيلي: الوكيل والقنوات والمعرفة والتحويل البشري جاهزة لفريق مغربي.",
        rows: [
          {
            label: "الدارجة والعربية",
            anselio:
              "الدارجة والعربية الفصحى والفرنسية والإنجليزية، مع الرد بلغة العميل.",
            other:
              "تعدد اللغات يعتمد على النماذج المختارة. لا يوجد ضبط منشور للدارجة المغربية.",
          },
          {
            label: "رقم مغربي",
            anselio: "رقم +212 يُوفَّر مع خطة Pro ويُفاتر بالدرهم.",
            other:
              "الاتصالات العالمية مدعومة، لكن توفير +212 والفوترة بالدرهم غير معلن.",
          },
          {
            label: "ما بعد الصوت",
            anselio:
              "الوكيل نفسه يجيب على المحادثة والبريد وواتساب وإنستغرام وماسنجر والرسائل النصية في صندوق واحد.",
            other: "يركز على الصوت. بقية القنوات وصندوق الوكيل عليك بناؤها.",
          },
          {
            label: "الفوترة",
            anselio: "خطط شهرية معلنة بالدرهم، دون ضريبة القيمة المضافة 20%.",
            other: "تسعير حسب الاستخدام بالدولار؛ تحقق من الأسعار لدى Retell AI.",
          },
        ],
        chooseOther: [
          "تريد البنية التحتية وستبني منتج مركز الاتصال بنفسك.",
          "فريقك يدير اتصالاته وخط النشر الخاص به بالفعل.",
        ],
        chooseAnselio: [
          "تحتاج وكيل دعم، لا حزمة تطوير.",
          "تريد الدارجة والرقم المغربي من البداية للنهاية.",
          "فريقك يعمل من لوحة تحكم لا من قاعدة كود.",
        ],
        faq: [
          {
            q: "ما الفرق الأساسي؟",
            a: "تمنح Retell AI المطورين مكوّنات الوكيل الصوتي. وتمنح أنسيليو فريق الدعم القنوات والمعرفة والتحويل والفوترة حول الوكيل.",
          },
          {
            q: "هل يغني أنسيليو عن مركز اتصال؟",
            a: "يغطي الدعم المعزز بالذكاء الاصطناعي عبر المحادثة والبريد والرسائل والصوت مع تولي بشري. أما إدارة القوى العاملة الواسعة فتُعالج عبر Enterprise.",
          },
        ],
      },
    },
  },
  {
    slug: "intercom-fin",
    competitor: "Intercom Fin",
    updated: "2026-12-03",
    copy: {
      en: {
        title: "Anselio vs Intercom Fin for Morocco",
        description:
          "Intercom Fin is a strong English-first AI agent inside Intercom. Anselio is built for Darija, Moroccan numbers and MAD billing. Compare fit, channels and pricing.",
        h1: "Anselio vs Intercom Fin",
        intro:
          "Fin is an excellent AI agent if you already run Intercom and your customers write in English. Anselio is built for the Moroccan case: Darija, +212 voice, WhatsApp and invoices in dirham.",
        rows: [
          {
            label: "Darija",
            anselio: "Native Darija and Modern Standard Arabic, alongside French and English.",
            other:
              "Multilingual support is published, but Darija quality and Moroccan dialect handling are not documented.",
          },
          {
            label: "Moroccan phone number",
            anselio: "Provisioned +212 number on the Pro plan, billed in MAD.",
            other:
              "Voice is available in Intercom, but Moroccan number provisioning and MAD billing are not published.",
          },
          {
            label: "Channels",
            anselio:
              "Chat, email, WhatsApp, Instagram, Messenger, SMS, voice and API in one inbox.",
            other:
              "Deep native channels inside Intercom, including chat, email and messaging where configured.",
          },
          {
            label: "Pricing",
            anselio: "Published monthly plans in MAD, excluding 20% VAT.",
            other:
              "Per-resolution and seat pricing in USD; confirm the current model with Intercom.",
          },
        ],
        chooseOther: [
          "You already run Intercom and your support is English-first.",
          "You want the wider Intercom suite and are willing to pay for it.",
        ],
        chooseAnselio: [
          "Most of your customers speak Darija or French.",
          "You need a Moroccan phone line and local billing.",
          "You want a smaller, cheaper surface than a full helpdesk suite.",
        ],
        faq: [
          {
            q: "Is Anselio a full Intercom replacement?",
            a: "It replaces the AI support layer across chat, email, messaging and voice. If you depend on Intercom's broader sales and lifecycle tooling, keep both or migrate deliberately.",
          },
          {
            q: "Can I import my help centre?",
            a: "Yes. Documents and FAQ pages can be added as knowledge sources, and the agent answers from them with retrieval.",
          },
        ],
      },
      fr: {
        title: "Anselio vs Intercom Fin au Maroc",
        description:
          "Intercom Fin est un bon agent IA anglophone. Anselio est conçu pour la Darija, les numéros marocains et la facturation en MAD. Comparez le fit, les canaux et les tarifs.",
        h1: "Anselio vs Intercom Fin",
        intro:
          "Fin est un excellent agent IA si vous utilisez déjà Intercom et que vos clients écrivent en anglais. Anselio est conçu pour le cas marocain : Darija, voix +212, WhatsApp et factures en dirham.",
        rows: [
          {
            label: "Darija",
            anselio: "Darija native et arabe standard, avec français et anglais.",
            other:
              "Le multilinguisme est annoncé, mais la qualité Darija et le traitement du dialecte marocain ne sont pas documentés.",
          },
          {
            label: "Numéro marocain",
            anselio: "Numéro +212 fourni avec le plan Pro, facturé en MAD.",
            other:
              "La voix existe dans Intercom, mais pas de fourniture de numéro marocain publiée ni de facturation en MAD.",
          },
          {
            label: "Canaux",
            anselio:
              "Chat, e-mail, WhatsApp, Instagram, Messenger, SMS, voix et API dans une seule boîte.",
            other:
              "Canaux natifs profonds dans Intercom, dont chat, e-mail et messagerie selon la configuration.",
          },
          {
            label: "Tarifs",
            anselio: "Forfaits mensuels publiés en MAD, hors TVA 20 %.",
            other:
              "Tarification par résolution et par siège en USD ; vérifiez le modèle actuel chez Intercom.",
          },
        ],
        chooseOther: [
          "Vous utilisez déjà Intercom et votre support est anglophone.",
          "Vous voulez toute la suite Intercom et acceptez le coût.",
        ],
        chooseAnselio: [
          "La plupart de vos clients parlent Darija ou français.",
          "Il vous faut une ligne marocaine et une facturation locale.",
          "Vous voulez une surface plus simple et moins chère qu'une suite helpdesk.",
        ],
        faq: [
          {
            q: "Anselio remplace-t-il tout Intercom ?",
            a: "Il remplace la couche support IA sur le chat, l'e-mail, la messagerie et la voix. Si vous dépendez des outils commerciaux d'Intercom, gardez les deux ou migrez progressivement.",
          },
          {
            q: "Puis-je importer mon centre d'aide ?",
            a: "Oui. Les documents et pages FAQ deviennent des sources de connaissance, et l'agent répond à partir d'eux.",
          },
        ],
      },
      ar: {
        title: "أنسيليو مقابل Intercom Fin في المغرب",
        description:
          "Intercom Fin وكيل ذكاء اصطناعي قوي للإنجليزية. أنسيليو مبني للدارجة والأرقام المغربية والفوترة بالدرهم. قارن الملاءمة والقنوات والتسعير.",
        h1: "أنسيليو مقابل Intercom Fin",
        intro:
          "Fin وكيل ممتاز إذا كنت تستخدم Intercom بالفعل وعملاؤك يكتبون بالإنجليزية. أنسيليو مبني للحالة المغربية: الدارجة وصوت +212 وواتساب وفواتير بالدرهم.",
        rows: [
          {
            label: "الدارجة",
            anselio: "دارجة أصيلة وعربية فصحى إلى جانب الفرنسية والإنجليزية.",
            other:
              "تعدد اللغات معلن، لكن جودة الدارجة والتعامل مع اللهجة المغربية غير موثقين.",
          },
          {
            label: "رقم مغربي",
            anselio: "رقم +212 يُوفَّر مع خطة Pro ويُفاتر بالدرهم.",
            other:
              "الصوت متاح في Intercom، لكن توفير رقم مغربي والفوترة بالدرهم غير معلنين.",
          },
          {
            label: "القنوات",
            anselio:
              "المحادثة والبريد وواتساب وإنستغرام وماسنجر والرسائل النصية والصوت وAPI في صندوق واحد.",
            other:
              "قنوات أصلية عميقة داخل Intercom، تشمل المحادثة والبريد والرسائل حسب الإعداد.",
          },
          {
            label: "التسعير",
            anselio: "خطط شهرية معلنة بالدرهم، دون ضريبة القيمة المضافة 20%.",
            other:
              "تسعير حسب الحل وعدد المقاعد بالدولار؛ تحقق من النموذج الحالي لدى Intercom.",
          },
        ],
        chooseOther: [
          "تستخدم Intercom بالفعل ودعمك موجّه بالإنجليزية.",
          "تريد مجموعة Intercom الكاملة وتقبل تكلفتها.",
        ],
        chooseAnselio: [
          "معظم عملائك يتحدثون الدارجة أو الفرنسية.",
          "تحتاج خطاً مغربياً وفوترة محلية.",
          "تريد حلاً أبسط وأقل تكلفة من حزمة helpdesk كاملة.",
        ],
        faq: [
          {
            q: "هل يستبدل أنسيليو Intercom بالكامل؟",
            a: "يستبدل طبقة الدعم بالذكاء الاصطناعي عبر المحادثة والبريد والرسائل والصوت. إذا كنت تعتمد على أدوات Intercom التجارية، أبقِ الاثنين أو انتقل تدريجياً.",
          },
          {
            q: "هل يمكنني استيراد مركز المساعدة؟",
            a: "نعم. تُضاف المستندات وصفحات الأسئلة كمصادر معرفة، ويجيب الوكيل منها.",
          },
        ],
      },
    },
  },
  {
    slug: "crisp",
    competitor: "Crisp",
    updated: "2026-12-03",
    copy: {
      en: {
        title: "Anselio vs Crisp for Moroccan customer service",
        description:
          "Crisp is a multichannel chat and helpdesk with AI. Anselio adds native Darija, Moroccan voice numbers and MAD billing. Compare channels, language and pricing.",
        h1: "Anselio vs Crisp",
        intro:
          "Crisp is a well-made shared inbox with chat, email and messaging, plus AI features. Anselio is narrower on purpose: AI-first support that speaks Darija and can answer a Moroccan phone line.",
        rows: [
          {
            label: "Darija and Arabic",
            anselio:
              "Darija, Modern Standard Arabic, French and English in one agent, answering in the customer's language.",
            other:
              "The interface and AI support many languages, but Moroccan Darija quality is not documented.",
          },
          {
            label: "Moroccan phone number",
            anselio: "Provisioned +212 number on the Pro plan, billed in MAD.",
            other:
              "Chat-first. Moroccan voice number provisioning and MAD billing are not published.",
          },
          {
            label: "AI scope",
            anselio:
              "The agent answers from your documents, performs actions such as booking and lead capture, and escalates with full history.",
            other:
              "AI assistance and automation inside a human-first helpdesk workflow.",
          },
          {
            label: "Pricing",
            anselio: "Published monthly plans in MAD, excluding 20% VAT.",
            other: "Plan pricing in EUR/USD; confirm current rates with Crisp.",
          },
        ],
        chooseOther: [
          "You want a human-first shared inbox with AI assisting the team.",
          "You already use Crisp and do not need Moroccan voice or Darija.",
        ],
        chooseAnselio: [
          "You want the AI to resolve conversations, not just suggest replies.",
          "Darija is a first language for your customers.",
          "You need a Moroccan phone line in the same inbox.",
        ],
        faq: [
          {
            q: "Does Anselio have a shared inbox?",
            a: "Yes. Every channel lands in one inbox, and a teammate can take over an active conversation with the full transcript.",
          },
          {
            q: "Can Crisp and Anselio coexist?",
            a: "They can, but running two inboxes usually creates duplicate work. Most teams choose one as the source of truth.",
          },
        ],
      },
      fr: {
        title: "Anselio vs Crisp pour le service client au Maroc",
        description:
          "Crisp est une boîte partagée multicanale avec IA. Anselio ajoute la Darija native, les numéros marocains et la facturation en MAD. Comparez.",
        h1: "Anselio vs Crisp",
        intro:
          "Crisp est une boîte de réception partagée bien conçue, avec chat, e-mail, messagerie et fonctions IA. Anselio est volontairement plus ciblé : un support piloté par l'IA qui parle Darija et répond sur une ligne marocaine.",
        rows: [
          {
            label: "Darija et arabe",
            anselio:
              "Darija, arabe standard, français et anglais dans un seul agent, avec réponse dans la langue du client.",
            other:
              "L'interface et l'IA gèrent de nombreuses langues, mais la qualité en Darija n'est pas documentée.",
          },
          {
            label: "Numéro marocain",
            anselio: "Numéro +212 fourni avec le plan Pro, facturé en MAD.",
            other:
              "Orienté chat. Pas de fourniture de numéro marocain publiée ni de facturation en MAD.",
          },
          {
            label: "Périmètre IA",
            anselio:
              "L'agent répond depuis vos documents, exécute des actions (réservation, capture de lead) et transfère avec l'historique.",
            other:
              "Assistance et automatisation IA dans un workflow helpdesk centré sur l'humain.",
          },
          {
            label: "Tarifs",
            anselio: "Forfaits mensuels publiés en MAD, hors TVA 20 %.",
            other: "Tarifs en EUR/USD ; vérifiez les tarifs actuels chez Crisp.",
          },
        ],
        chooseOther: [
          "Vous voulez une boîte partagée centrée sur l'humain, avec l'IA en assistance.",
          "Vous utilisez déjà Crisp sans besoin de voix marocaine ni de Darija.",
        ],
        chooseAnselio: [
          "Vous voulez que l'IA résolve les conversations, pas seulement suggère.",
          "La Darija est une langue courante pour vos clients.",
          "Il vous faut une ligne marocaine dans la même boîte.",
        ],
        faq: [
          {
            q: "Anselio a-t-il une boîte partagée ?",
            a: "Oui. Tous les canaux arrivent dans une seule boîte, et un collègue peut reprendre une conversation avec la transcription complète.",
          },
          {
            q: "Crisp et Anselio peuvent-ils coexister ?",
            a: "Oui, mais deux boîtes créent souvent du travail en double. La plupart des équipes choisissent une source de vérité.",
          },
        ],
      },
      ar: {
        title: "أنسيليو مقابل Crisp لخدمة العملاء في المغرب",
        description:
          "Crisp صندوق وارد مشترك متعدد القنوات مع ذكاء اصطناعي. يضيف أنسيليو الدارجة والأرقام المغربية والفوترة بالدرهم. قارن بينهما.",
        h1: "أنسيليو مقابل Crisp",
        intro:
          "Crisp صندوق وارد مشترك جيد التصميم للمحادثة والبريد والرسائل مع ميزات ذكاء اصطناعي. أنسيليو أضيق عن قصد: دعم يقوده الذكاء الاصطناعي ويتحدث الدارجة ويجيب على خط هاتف مغربي.",
        rows: [
          {
            label: "الدارجة والعربية",
            anselio:
              "الدارجة والعربية الفصحى والفرنسية والإنجليزية في وكيل واحد، مع الرد بلغة العميل.",
            other:
              "تدعم الواجهة والذكاء الاصطناعي لغات كثيرة، لكن جودة الدارجة المغربية غير موثقة.",
          },
          {
            label: "رقم مغربي",
            anselio: "رقم +212 يُوفَّر مع خطة Pro ويُفاتر بالدرهم.",
            other:
              "يركز على المحادثة. لا توفير لرقم مغربي ولا فوترة بالدرهم بشكل معلن.",
          },
          {
            label: "نطاق الذكاء الاصطناعي",
            anselio:
              "يجيب الوكيل من مستنداتك، وينفذ إجراءات كالحجز وجمع العملاء المحتملين، ويحوّل مع السجل الكامل.",
            other: "مساعدة وأتمتة بالذكاء الاصطناعي داخل سير عمل helpdesk يبدأ من الإنسان.",
          },
          {
            label: "التسعير",
            anselio: "خطط شهرية معلنة بالدرهم، دون ضريبة القيمة المضافة 20%.",
            other: "أسعار باليورو/الدولار؛ تحقق من الأسعار الحالية لدى Crisp.",
          },
        ],
        chooseOther: [
          "تريد صندوقاً مشتركاً يبدأ من الإنسان مع مساعدة الذكاء الاصطناعي.",
          "تستخدم Crisp بالفعل ولا تحتاج صوتاً مغربياً أو دارجة.",
        ],
        chooseAnselio: [
          "تريد أن يحل الذكاء الاصطناعي المحادثات لا أن يقترح فقط.",
          "الدارجة لغة أساسية لدى عملائك.",
          "تحتاج خطاً مغربياً في الصندوق نفسه.",
        ],
        faq: [
          {
            q: "هل لدى أنسيليو صندوق وارد مشترك؟",
            a: "نعم. تصل كل القنوات إلى صندوق واحد، ويمكن لزميل تولي محادثة جارية مع النص الكامل.",
          },
          {
            q: "هل يمكن استخدام Crisp وأنسيليو معاً؟",
            a: "ممكن، لكن صندوقين يخلقان عادة عملاً مكرراً. معظم الفرق تختار مصدراً واحداً للحقيقة.",
          },
        ],
      },
    },
  },
  {
    slug: "tidio",
    competitor: "Tidio",
    updated: "2026-12-03",
    copy: {
      en: {
        title: "Anselio vs Tidio for Moroccan businesses",
        description:
          "Tidio is an SMB chat tool with a good AI assistant. Anselio is built for Moroccan support: Darija, +212 voice, WhatsApp and MAD pricing. Compare fit and channels.",
        h1: "Anselio vs Tidio",
        intro:
          "Tidio is a friendly live-chat and AI assistant for small businesses. Anselio targets the harder Moroccan case: customers who write in Darija, call a +212 number and expect one shared history.",
        rows: [
          {
            label: "Darija and Arabic",
            anselio:
              "Darija, Modern Standard Arabic, French and English in one agent.",
            other:
              "The AI assistant supports many languages, but Moroccan Darija handling is not documented.",
          },
          {
            label: "Voice",
            anselio: "Inbound AI calls on a provisioned Moroccan number, Pro plan and above.",
            other: "Chat-first. Moroccan inbound voice is not part of the published product.",
          },
          {
            label: "Channels",
            anselio:
              "Chat, email, WhatsApp, Instagram, Messenger, SMS, voice and API in one inbox.",
            other:
              "Website chat, email and messaging integrations, focused on small teams.",
          },
          {
            label: "Pricing",
            anselio: "Published monthly plans in MAD, excluding 20% VAT.",
            other: "Plan pricing in USD/EUR; confirm current rates with Tidio.",
          },
        ],
        chooseOther: [
          "You only need a website chat widget and a simple bot.",
          "Your customers write in English and you have no phone channel.",
        ],
        chooseAnselio: [
          "Your support runs on WhatsApp and phone, not just a website widget.",
          "You want Darija handled without prompt engineering.",
          "You need local billing and a Moroccan number.",
        ],
        faq: [
          {
            q: "Is Anselio more expensive than Tidio?",
            a: "Plan prices differ by currency and scope. Anselio is billed in MAD and includes channels Tidio does not publish, such as Moroccan inbound voice. Compare the published pricing pages directly.",
          },
          {
            q: "Can I start with one channel?",
            a: "Yes. Most teams start with website chat or WhatsApp and add email and voice later; the knowledge base is shared across channels.",
          },
        ],
      },
      fr: {
        title: "Anselio vs Tidio pour les entreprises marocaines",
        description:
          "Tidio est un outil de chat pour PME avec un bon assistant IA. Anselio vise le cas marocain : Darija, voix +212, WhatsApp et tarifs en MAD. Comparez.",
        h1: "Anselio vs Tidio",
        intro:
          "Tidio est un chat en direct simple avec un assistant IA pour les petites entreprises. Anselio cible le cas marocain plus exigeant : des clients qui écrivent en Darija, appellent un numéro +212 et attendent un historique partagé.",
        rows: [
          {
            label: "Darija et arabe",
            anselio: "Darija, arabe standard, français et anglais dans un seul agent.",
            other:
              "L'assistant IA gère de nombreuses langues, mais la Darija marocaine n'est pas documentée.",
          },
          {
            label: "Voix",
            anselio:
              "Appels entrants IA sur un numéro marocain fourni, à partir du plan Pro.",
            other:
              "Orienté chat. La voix entrante marocaine ne fait pas partie du produit publié.",
          },
          {
            label: "Canaux",
            anselio:
              "Chat, e-mail, WhatsApp, Instagram, Messenger, SMS, voix et API dans une seule boîte.",
            other:
              "Chat web, e-mail et intégrations de messagerie, pensés pour les petites équipes.",
          },
          {
            label: "Tarifs",
            anselio: "Forfaits mensuels publiés en MAD, hors TVA 20 %.",
            other: "Tarifs en USD/EUR ; vérifiez les tarifs actuels chez Tidio.",
          },
        ],
        chooseOther: [
          "Vous avez seulement besoin d'un widget de chat et d'un bot simple.",
          "Vos clients écrivent en anglais et vous n'avez pas de canal téléphonique.",
        ],
        chooseAnselio: [
          "Votre support passe par WhatsApp et le téléphone, pas seulement le site.",
          "Vous voulez la Darija sans ingénierie de prompt.",
          "Il vous faut une facturation locale et un numéro marocain.",
        ],
        faq: [
          {
            q: "Anselio est-il plus cher que Tidio ?",
            a: "Les prix diffèrent selon la devise et le périmètre. Anselio est facturé en MAD et inclut des canaux que Tidio ne publie pas, comme la voix entrante marocaine. Comparez les pages tarifaires.",
          },
          {
            q: "Puis-je commencer avec un seul canal ?",
            a: "Oui. La plupart des équipes démarrent par le chat ou WhatsApp, puis ajoutent l'e-mail et la voix. La base de connaissances est partagée.",
          },
        ],
      },
      ar: {
        title: "أنسيليو مقابل Tidio للشركات المغربية",
        description:
          "Tidio أداة محادثة للشركات الصغيرة مع مساعد ذكي. أنسيليو مبني للدعم المغربي: الدارجة وصوت +212 وواتساب وأسعار بالدرهم. قارن.",
        h1: "أنسيليو مقابل Tidio",
        intro:
          "Tidio محادثة مباشرة بسيطة مع مساعد ذكي للشركات الصغيرة. يستهدف أنسيليو الحالة المغربية الأصعب: عملاء يكتبون بالدارجة ويتصلون برقم +212 ويتوقعون سجلاً مشتركاً.",
        rows: [
          {
            label: "الدارجة والعربية",
            anselio: "الدارجة والعربية الفصحى والفرنسية والإنجليزية في وكيل واحد.",
            other: "المساعد الذكي يدعم لغات كثيرة، لكن الدارجة المغربية غير موثقة.",
          },
          {
            label: "الصوت",
            anselio: "مكالمات واردة بالذكاء الاصطناعي على رقم مغربي، من خطة Pro فما فوق.",
            other: "يركز على المحادثة. الصوت الوارد المغربي ليس ضمن المنتج المعلن.",
          },
          {
            label: "القنوات",
            anselio:
              "المحادثة والبريد وواتساب وإنستغرام وماسنجر والرسائل النصية والصوت وAPI في صندوق واحد.",
            other: "محادثة الموقع والبريد وتكاملات المراسلة، موجهة للفرق الصغيرة.",
          },
          {
            label: "التسعير",
            anselio: "خطط شهرية معلنة بالدرهم، دون ضريبة القيمة المضافة 20%.",
            other: "أسعار بالدولار/اليورو؛ تحقق من الأسعار الحالية لدى Tidio.",
          },
        ],
        chooseOther: [
          "تحتاج فقط أداة محادثة للموقع وروبوتاً بسيطاً.",
          "عملاؤك يكتبون بالإنجليزية وليس لديك قناة هاتفية.",
        ],
        chooseAnselio: [
          "دعمك يعمل عبر واتساب والهاتف لا عبر الموقع فقط.",
          "تريد الدارجة دون هندسة نصوص.",
          "تحتاج فوترة محلية ورقماً مغربياً.",
        ],
        faq: [
          {
            q: "هل أنسيليو أغلى من Tidio؟",
            a: "تختلف الأسعار حسب العملة والنطاق. أنسيليو يُفاتر بالدرهم ويشمل قنوات لا يعلنها Tidio مثل الصوت الوارد المغربي. قارن صفحات التسعير مباشرة.",
          },
          {
            q: "هل أبدأ بقناة واحدة؟",
            a: "نعم. تبدأ معظم الفرق بالمحادثة أو واتساب ثم تضيف البريد والصوت. قاعدة المعرفة مشتركة.",
          },
        ],
      },
    },
  },
];

export function getComparison(slug: string): Comparison | undefined {
  return COMPARISONS.find((comparison) => comparison.slug === slug);
}
