import { PHONE_OVERAGE_MAD, PHONE_PACK_INCLUDED_MINUTES } from "@/lib/billing/phone-addon";

import type { Solution } from "./types";

/**
 * Use-case and geo landing pages.
 *
 * Every claim reuses the facts in `lib/seo/ai-facts.ts`: channels, languages, plans and
 * compliance. Do not add numbers or customer stories here that the company cannot show.
 */
export const SOLUTIONS: Solution[] = [
  {
    slug: "voice-chat-maroc",
    copy: {
      en: {
        title: "Maroc voice chat: talk to an AI in Darija",
        description:
          "Voice chat in Morocco with an AI agent that understands Darija, Arabic, French and English, answers on a +212 number and transfers to a human with the transcript.",
        h1: "Maroc voice chat with an AI that speaks Darija",
        intro:
          "Anselio is an AI customer service platform for Moroccan businesses. Its voice agent answers a real phone call in Darija, Modern Standard Arabic, French or English, resolves the request or transfers it to your team with the full transcript.",
        table: {
          caption: "Voice chat compared with a keypad phone menu",
          columns: ["Anselio voice chat", "Keypad menu (IVR)"],
          rows: [
            {
              label: "Hours",
              anselio: "24/7, including nights and holidays",
              other: "24/7, but only the options already recorded",
            },
            {
              label: "Language",
              anselio: "Darija, Arabic, French and English, switched mid-call",
              other: "One recorded language per menu branch",
            },
            {
              label: "What it handles",
              anselio: "Open questions, plus booking, lead capture and order lookup",
              other: "Only the paths someone configured in advance",
            },
            {
              label: "Handoff",
              anselio: "Transfers to a human with the full transcript",
              other: "A queue or callback with no context",
            },
            {
              label: "Changes",
              anselio: "Edit the knowledge base; no menu tree to rebuild",
              other: "Re-record prompts and rewire the keypad tree",
            },
          ],
        },
        sections: [
          {
            h2: "What voice chat means in Morocco",
            body: "Voice chat means speaking out loud to an AI instead of typing or listening to a keypad menu. In Morocco it covers two everyday cases: a customer calls a business and talks to an agent, and a team tests the same agent from the dashboard before it goes live. Anselio runs both on one agent and one knowledge base.",
          },
          {
            h2: "Darija is the hard part",
            body: "Moroccan callers switch language mid-sentence: Darija for the request, French for a price or a date, Arabic for a name or an address. A voice agent has to detect the language on every turn and answer in it. Asking a caller to press 1 for Arabic breaks the conversation before it starts.",
            items: [
              "Answer in the language of the last sentence, not the first.",
              "Keep spoken answers to one to three sentences.",
              "Accept Darija written in Arabic script and in Latin script.",
            ],
          },
          {
            h2: "What a call actually sounds like",
            body: "A voice chat session is short by design. The agent asks one thing at a time, confirms anything it is about to do, and never reads a paragraph down the phone.",
            items: [
              "The caller dials the +212 number, or your existing line forwards to it.",
              "A recording-consent message plays before anything is captured.",
              "The agent greets the caller, detects the language and listens for the request.",
              "It answers from your documents, or performs the action: booking, lead capture, order status.",
              "If the request is outside its scope, it transfers the call to a human with the transcript.",
              "Every call ends with a summary and a searchable transcript in the dashboard.",
            ],
          },
          {
            h2: "A real Moroccan number, not a foreign one",
            body: `On the Pro plan Anselio provisions a Moroccan +212 number and includes ${PHONE_PACK_INCLUDED_MINUTES} AI voice minutes per month. Beyond that, voice is billed at ${PHONE_OVERAGE_MAD} MAD per minute, excluding 20% VAT. A business that wants to keep its current line forwards it to the Anselio number through its carrier.`,
          },
          {
            h2: "Sensitive input goes to the keypad",
            body: "PINs, card numbers and passwords should never be spoken, and an AI that asks for them out loud is a liability. Anselio routes those steps to the keypad, keeps them out of the transcript, and opens every call with a recording notice. Recordings are stored privately, never in a public bucket.",
          },
          {
            h2: "Voice chat versus a phone menu",
            body: "An IVR asks callers to choose from a list someone predicted in advance. A conversational agent lets them say what they need, interrupt, change their mind and ask a follow-up. The menu resolves the paths it was built for; the agent handles the long tail and escalates the rest.",
            items: [
              "No keypad tree to design or maintain.",
              "Darija, French, Arabic and English in the same call.",
              "A transcript and a quality score for every conversation.",
            ],
          },
          {
            h2: "Where voice chat does not fit",
            body: "AI calling is built around Moroccan numbers, so it suits businesses that operate in Morocco. It is not a consumer social voice-chat app, and it cannot rescue a bad microphone or a call from a crowded street. For card payments, keep the keypad or send a payment link instead of reading digits aloud.",
          },
          {
            h2: "How to hear it before you buy",
            body: "Create an account, add your FAQ, delivery policy or price list, and test the agent in the dashboard. When the answers sound right, add the Moroccan number on Pro, forward your existing line, and review the first real calls in the transcript view.",
          },
        ],
        faq: [
          {
            q: "What is voice chat in Morocco?",
            a: "Voice chat is a spoken conversation with an AI agent instead of a keypad menu or a human queue. On Anselio a customer calls a Moroccan +212 number, speaks in Darija, Arabic, French or English, and the agent answers the question or performs the action.",
          },
          {
            q: "Can I voice chat with an AI in Darija?",
            a: "Yes. The voice agent detects Darija, Modern Standard Arabic, French and English on each turn and replies in the language the caller used. When confidence is low it offers a human rather than guessing.",
          },
          {
            q: "Do I need a new phone number?",
            a: "No. You can forward your existing business line to the Anselio number through your carrier, or use the +212 number that Anselio provisions on the Pro plan.",
          },
          {
            q: "Which languages does the voice agent speak?",
            a: "Moroccan Arabic (Darija), Modern Standard Arabic, French and English. It follows the language of the last thing the caller said.",
          },
          {
            q: "Can the AI book an appointment during a call?",
            a: "Yes. The agent can book appointments, capture a lead, take a message and look up an order or account, and it confirms the details before it acts.",
          },
          {
            q: "What happens when the AI does not understand?",
            a: "It transfers the call to a human with the transcript attached, or takes a message and creates a follow-up. It also escalates on low confidence, repeated failed attempts, and anything involving money, health or a complaint.",
          },
          {
            q: "Are calls recorded?",
            a: "Every call starts with a recording-consent message. Transcripts and summaries appear in the dashboard, recordings are stored privately, and the platform follows Moroccan law 09-08 and GDPR-aligned handling. Any caller can ask for a human at any time.",
          },
          {
            q: "How much does a voice chat minute cost?",
            a: `The Pro plan includes ${PHONE_PACK_INCLUDED_MINUTES} AI voice minutes per month with one Moroccan number. Additional minutes are billed at ${PHONE_OVERAGE_MAD} MAD per minute, excluding 20% VAT; current plan prices are on the pricing page.`,
          },
        ],
      },
      fr: {
        title: "Voice chat Maroc : parlez à une IA en darija",
        description:
          "Le voice chat au Maroc avec un agent IA qui comprend la darija, l'arabe, le français et l'anglais, répond sur un numéro +212 et transfère à un humain avec la transcription.",
        h1: "Le voice chat au Maroc, avec une IA qui parle darija",
        intro:
          "Anselio est une plateforme de service client par IA pour les entreprises marocaines. Son agent vocal répond à un vrai appel téléphonique en darija, en arabe standard, en français ou en anglais, résout la demande ou la transfère à votre équipe avec la transcription complète.",
        table: {
          caption: "Le voice chat comparé à un menu téléphonique à touches",
          columns: ["Voice chat Anselio", "Menu à touches (IVR)"],
          rows: [
            {
              label: "Horaires",
              anselio: "24/7, y compris la nuit et les jours fériés",
              other: "24/7, mais uniquement les options déjà enregistrées",
            },
            {
              label: "Langue",
              anselio: "Darija, arabe, français et anglais, changés en cours d'appel",
              other: "Une langue enregistrée par branche du menu",
            },
            {
              label: "Ce qu'il traite",
              anselio: "Questions ouvertes, plus rendez-vous, capture de lead et suivi de commande",
              other: "Uniquement les chemins configurés à l'avance",
            },
            {
              label: "Transfert",
              anselio: "Vers un humain avec la transcription complète",
              other: "Une file ou un rappel sans contexte",
            },
            {
              label: "Mises à jour",
              anselio: "Modifier la base de connaissances, sans reconstruire d'arborescence",
              other: "Réenregistrer les messages et recâbler l'arborescence",
            },
          ],
        },
        sections: [
          {
            h2: "Ce que veut dire voice chat au Maroc",
            body: "Le voice chat, ou chat vocal, c'est parler à voix haute à une IA au lieu d'écrire ou d'écouter un menu à touches. Au Maroc, cela couvre deux cas du quotidien : un client appelle une entreprise et parle à un agent, et une équipe teste le même agent depuis le tableau de bord avant sa mise en ligne. Anselio fait les deux avec un seul agent et une seule base de connaissances.",
          },
          {
            h2: "La darija, c'est le vrai obstacle",
            body: "Les appelants marocains changent de langue en cours de phrase : la darija pour la demande, le français pour un prix ou une date, l'arabe pour un nom ou une adresse. L'agent doit détecter la langue à chaque tour et répondre dans celle-ci. Demander d'appuyer sur 1 pour l'arabe casse la conversation avant qu'elle commence.",
            items: [
              "Répondre dans la langue de la dernière phrase, pas de la première.",
              "Limiter les réponses parlées à une à trois phrases.",
              "Accepter la darija en écriture arabe et en écriture latine.",
            ],
          },
          {
            h2: "À quoi ressemble un appel",
            body: "Une session de voice chat est courte par construction. L'agent pose une question à la fois, confirme ce qu'il s'apprête à faire, et ne lit jamais un paragraphe au téléphone.",
            items: [
              "L'appelant compose le numéro +212, ou sa ligne existante y est renvoyée.",
              "Un message de consentement à l'enregistrement passe avant toute capture.",
              "L'agent salue, détecte la langue et écoute la demande.",
              "Il répond à partir de vos documents, ou exécute l'action : rendez-vous, capture de lead, suivi de commande.",
              "Si la demande sort de son périmètre, il transfère l'appel à un humain avec la transcription.",
              "Chaque appel se termine par un résumé et une transcription consultable dans le tableau de bord.",
            ],
          },
          {
            h2: "Un vrai numéro marocain",
            body: `Avec le plan Pro, Anselio fournit un numéro marocain +212 et inclut ${PHONE_PACK_INCLUDED_MINUTES} minutes vocales IA par mois. Au-delà, la voix est facturée ${PHONE_OVERAGE_MAD} MAD par minute, hors TVA de 20 %. Une entreprise qui garde sa ligne actuelle la renvoie vers le numéro Anselio via son opérateur.`,
          },
          {
            h2: "Les données sensibles passent par le clavier",
            body: "Les codes PIN, numéros de carte et mots de passe ne doivent jamais être dictés, et une IA qui les demande à voix haute est un risque. Anselio renvoie ces étapes vers le clavier, les garde hors de la transcription et ouvre chaque appel par un message d'enregistrement. Les enregistrements sont stockés en privé, jamais dans un bucket public.",
          },
          {
            h2: "Voice chat ou menu téléphonique",
            body: "Un IVR demande d'abord de choisir dans une liste prévue à l'avance. Un agent conversationnel laisse l'appelant dire ce qu'il veut, interrompre, changer d'avis et poser une question de suivi. Le menu résout les chemins pour lesquels il a été construit ; l'agent traite le reste et escalade.",
            items: [
              "Aucune arborescence de touches à concevoir ni à maintenir.",
              "Darija, français, arabe et anglais dans le même appel.",
              "Une transcription et un score qualité pour chaque conversation.",
            ],
          },
          {
            h2: "Là où le voice chat ne convient pas",
            body: "L'appel IA repose sur des numéros marocains : il vise les entreprises qui opèrent au Maroc. Ce n'est pas une application grand public de chat vocal entre particuliers, et il ne corrige pas un mauvais micro ni un appel depuis une rue bruyante. Pour les paiements par carte, gardez le clavier ou envoyez un lien de paiement.",
          },
          {
            h2: "L'écouter avant d'acheter",
            body: "Créez un compte, ajoutez votre FAQ, votre politique de livraison ou votre liste de prix, et testez l'agent dans le tableau de bord. Quand les réponses sont justes, ajoutez le numéro marocain avec le plan Pro, renvoyez votre ligne, et relisez les premiers appels réels dans les transcriptions.",
          },
        ],
        faq: [
          {
            q: "Qu'est-ce que le voice chat au Maroc ?",
            a: "Le voice chat est une conversation parlée avec un agent IA, au lieu d'un menu à touches ou d'une file d'attente humaine. Sur Anselio, le client appelle un numéro marocain +212, parle en darija, arabe, français ou anglais, et l'agent répond ou exécute l'action.",
          },
          {
            q: "Peut-on faire du voice chat avec une IA en darija ?",
            a: "Oui. L'agent vocal détecte la darija, l'arabe standard, le français et l'anglais à chaque tour et répond dans la langue utilisée. Quand la confiance est faible, il propose un humain au lieu de deviner.",
          },
          {
            q: "Faut-il un nouveau numéro ?",
            a: "Non. Vous pouvez renvoyer votre ligne professionnelle actuelle vers le numéro Anselio via votre opérateur, ou utiliser le numéro +212 fourni avec le plan Pro.",
          },
          {
            q: "Quelles langues parle l'agent vocal ?",
            a: "Arabe marocain (darija), arabe standard, français et anglais. Il suit la langue de la dernière phrase de l'appelant.",
          },
          {
            q: "L'IA peut-elle prendre un rendez-vous pendant l'appel ?",
            a: "Oui. L'agent peut réserver un rendez-vous, capturer un lead, prendre un message et consulter une commande ou un compte, et il confirme les détails avant d'agir.",
          },
          {
            q: "Que se passe-t-il si l'IA ne comprend pas ?",
            a: "Elle transfère l'appel à un humain avec la transcription, ou prend un message et crée un suivi. Elle escalade aussi en cas de confiance faible, d'échecs répétés, et dès qu'il est question d'argent, de santé ou de réclamation.",
          },
          {
            q: "Les appels sont-ils enregistrés ?",
            a: "Chaque appel commence par un message de consentement à l'enregistrement. Les transcriptions et résumés apparaissent dans le tableau de bord, les enregistrements sont stockés en privé, et la plateforme suit la loi marocaine 09-08 et une gestion alignée sur le RGPD. Tout appelant peut demander un humain à tout moment.",
          },
          {
            q: "Combien coûte une minute de voice chat ?",
            a: `Le plan Pro inclut ${PHONE_PACK_INCLUDED_MINUTES} minutes vocales IA par mois avec un numéro marocain. Les minutes supplémentaires sont facturées ${PHONE_OVERAGE_MAD} MAD par minute, hors TVA de 20 % ; les prix actuels des plans sont sur la page tarifs.`,
          },
        ],
      },
      ar: {
        title: "دردشة صوتية في المغرب مع وكيل ذكي بالدارجة",
        description:
          "دردشة صوتية في المغرب مع وكيل ذكاء اصطناعي يفهم الدارجة والعربية والفرنسية والإنجليزية، يجيب على رقم +212 ويحوّل المكالمة إلى موظف بشري مع النص الكامل.",
        h1: "دردشة صوتية بالذكاء الاصطناعي في المغرب، بالدارجة",
        intro:
          "أنسيليو منصة خدمة عملاء بالذكاء الاصطناعي للشركات المغربية. يجيب وكيلها الصوتي على مكالمة هاتفية حقيقية بالدارجة أو العربية الفصحى أو الفرنسية أو الإنجليزية، ويحل الطلب أو يحوّله إلى فريقك مع النص الكامل للمحادثة.",
        table: {
          caption: "الدردشة الصوتية مقارنة بقائمة هاتف بالأزرار",
          columns: ["الدردشة الصوتية مع أنسيليو", "قائمة الأزرار (IVR)"],
          rows: [
            {
              label: "ساعات العمل",
              anselio: "24/7، بما في ذلك الليل والعطل",
              other: "24/7، لكن فقط الخيارات المسجلة مسبقاً",
            },
            {
              label: "اللغة",
              anselio: "الدارجة والعربية والفرنسية والإنجليزية، وتتغير أثناء المكالمة",
              other: "لغة واحدة مسجلة لكل فرع من القائمة",
            },
            {
              label: "ما تتعامل معه",
              anselio: "أسئلة مفتوحة، إضافة إلى الحجز وتسجيل العملاء وحالة الطلب",
              other: "فقط المسارات التي أعدّها أحدهم مسبقاً",
            },
            {
              label: "التحويل",
              anselio: "إلى موظف بشري مع النص الكامل",
              other: "طابور أو معاودة اتصال دون سياق",
            },
            {
              label: "التحديثات",
              anselio: "عدّل قاعدة المعرفة، دون إعادة بناء شجرة",
              other: "إعادة تسجيل الرسائل وإعادة توصيل شجرة الأزرار",
            },
          ],
        },
        sections: [
          {
            h2: "ماذا تعني الدردشة الصوتية في المغرب",
            body: "الدردشة الصوتية تعني التحدث بصوت عالٍ إلى ذكاء اصطناعي بدل الكتابة أو الاستماع إلى قائمة أزرار. في المغرب تغطي حالتين يوميتين: عميل يتصل بشركة ويتحدث إلى وكيل، وفريق يختبر الوكيل نفسه من لوحة التحكم قبل نشره. يشغّل أنسيليو الحالتين بوكيل واحد وقاعدة معرفة واحدة.",
          },
          {
            h2: "الدارجة هي الجزء الصعب",
            body: "المتصل المغربي يغيّر اللغة في منتصف الجملة: الدارجة للطلب، الفرنسية للسعر أو التاريخ، العربية للاسم أو العنوان. على الوكيل أن يكتشف اللغة في كل جولة ويجيب بها. مطالبة المتصل بالضغط على 1 للعربية تقطع المحادثة قبل أن تبدأ.",
            items: [
              "أجب بلغة الجملة الأخيرة، لا الأولى.",
              "اجعل الإجابات المنطوقة من جملة إلى ثلاث جمل.",
              "اقبل الدارجة بالحرف العربي وبالحرف اللاتيني.",
            ],
          },
          {
            h2: "كيف تبدو المكالمة فعلياً",
            body: "جلسة الدردشة الصوتية قصيرة بطبيعتها. يسأل الوكيل عن شيء واحد في كل مرة، ويؤكد ما سيفعله، ولا يقرأ فقرة كاملة على الهاتف.",
            items: [
              "يتصل العميل برقم +212، أو يُحوَّل خطه الحالي إليه.",
              "تُشغَّل رسالة الموافقة على التسجيل قبل تسجيل أي شيء.",
              "يرحّب الوكيل بالمتصل، ويكتشف اللغة، ويستمع إلى الطلب.",
              "يجيب من مستنداتك، أو ينفّذ الإجراء: حجز موعد، تسجيل عميل محتمل، حالة طلب.",
              "إذا خرج الطلب عن نطاقه، يحوّل المكالمة إلى موظف بشري مع النص الكامل.",
              "تنتهي كل مكالمة بملخص ونص قابل للبحث في لوحة التحكم.",
            ],
          },
          {
            h2: "رقم مغربي حقيقي",
            body: `مع خطة Pro يوفّر أنسيليو رقماً مغربياً +212 ويشمل ${PHONE_PACK_INCLUDED_MINUTES} دقيقة صوتية بالذكاء الاصطناعي شهرياً. وما زاد عن ذلك يُحاسَب عليه بـ ${PHONE_OVERAGE_MAD} دراهم للدقيقة، دون احتساب ضريبة القيمة المضافة 20%. والشركة التي تريد الاحتفاظ بخطها الحالي تحوّله إلى رقم أنسيليو عبر مشغّلها.`,
          },
          {
            h2: "البيانات الحساسة عبر لوحة المفاتيح",
            body: "رموز PIN وأرقام البطاقات وكلمات المرور لا تُقال صوتياً أبداً، والذكاء الاصطناعي الذي يطلبها بصوت عالٍ يمثّل خطراً. يوجّه أنسيليو هذه الخطوات إلى لوحة المفاتيح، ويُبقيها خارج النص، ويفتتح كل مكالمة بإشعار التسجيل. تُخزَّن التسجيلات بشكل خاص، وليس في مساحة عامة.",
          },
          {
            h2: "الدردشة الصوتية أم قائمة الهاتف",
            body: "نظام IVR يطلب من المتصل الاختيار من قائمة أعدّها أحدهم مسبقاً. الوكيل الحواري يتركه يقول ما يريد، ويقاطع، ويغيّر رأيه، ويطرح سؤالاً لاحقاً. القائمة تحل المسارات التي بُنيت لها؛ الوكيل يتعامل مع الباقي ويحوّله.",
            items: [
              "لا شجرة أزرار لتصميمها أو صيانتها.",
              "الدارجة والفرنسية والعربية والإنجليزية في المكالمة نفسها.",
              "نص كامل ودرجة جودة لكل محادثة.",
            ],
          },
          {
            h2: "أين لا تناسب الدردشة الصوتية",
            body: "المكالمات بالذكاء الاصطناعي مبنية على أرقام مغربية، لذا تناسب الشركات التي تعمل في المغرب. ليست تطبيق دردشة صوتية اجتماعية بين الأفراد، ولا تعالج ميكروفوناً سيئاً أو مكالمة من شارع مزدحم. للمدفوعات بالبطاقة، أبقِ لوحة المفاتيح أو أرسل رابط دفع بدل قراءة الأرقام بصوت عالٍ.",
          },
          {
            h2: "استمع إليها قبل الشراء",
            body: "أنشئ حساباً، وأضف الأسئلة الشائعة أو سياسة التوصيل أو قائمة الأسعار، واختبر الوكيل في لوحة التحكم. عندما تصبح الإجابات صحيحة، أضف الرقم المغربي مع خطة Pro، وحوّل خطك الحالي، وراجع أول المكالمات الحقيقية في النصوص.",
          },
        ],
        faq: [
          {
            q: "ما هي الدردشة الصوتية في المغرب؟",
            a: "الدردشة الصوتية محادثة منطوقة مع وكيل ذكاء اصطناعي بدل قائمة أزرار أو طابور بشري. في أنسيليو يتصل العميل برقم مغربي +212، ويتحدث بالدارجة أو العربية أو الفرنسية أو الإنجليزية، فيجيب الوكيل أو ينفّذ الإجراء.",
          },
          {
            q: "هل يمكن الدردشة الصوتية مع ذكاء اصطناعي بالدارجة؟",
            a: "نعم. يكتشف الوكيل الصوتي الدارجة والعربية الفصحى والفرنسية والإنجليزية في كل جولة ويجيب باللغة المستخدمة. وعندما تكون الثقة منخفضة يعرض موظفاً بشرياً بدل التخمين.",
          },
          {
            q: "هل أحتاج إلى رقم جديد؟",
            a: "لا. يمكنك تحويل خط عملك الحالي إلى رقم أنسيليو عبر مشغّلك، أو استخدام الرقم +212 الذي يوفره أنسيليو مع خطة Pro.",
          },
          {
            q: "ما اللغات التي يتحدثها الوكيل الصوتي؟",
            a: "العربية المغربية (الدارجة)، والعربية الفصحى، والفرنسية، والإنجليزية. ويتبع لغة آخر جملة قالها المتصل.",
          },
          {
            q: "هل يمكن للذكاء الاصطناعي حجز موعد أثناء المكالمة؟",
            a: "نعم. يمكنه حجز موعد، وتسجيل عميل محتمل، وأخذ رسالة، والاستعلام عن طلب أو حساب، ويؤكد التفاصيل قبل التنفيذ.",
          },
          {
            q: "ماذا يحدث إذا لم يفهم الذكاء الاصطناعي؟",
            a: "يحوّل المكالمة إلى موظف بشري مع النص الكامل، أو يأخذ رسالة وينشئ متابعة. ويحوّل أيضاً عند انخفاض الثقة أو تكرار الفشل، وعند أي موضوع يتعلق بالمال أو الصحة أو شكوى.",
          },
          {
            q: "هل تُسجَّل المكالمات؟",
            a: "تبدأ كل مكالمة برسالة موافقة على التسجيل. تظهر النصوص والملخصات في لوحة التحكم، وتُخزَّن التسجيلات بشكل خاص، وتتبع المنصة القانون المغربي 09-08 وممارسات متوافقة مع GDPR. ويمكن لأي متصل طلب موظف بشري في أي وقت.",
          },
          {
            q: "كم تكلف دقيقة الدردشة الصوتية؟",
            a: `تشمل خطة Pro ${PHONE_PACK_INCLUDED_MINUTES} دقيقة صوتية بالذكاء الاصطناعي شهرياً مع رقم مغربي واحد. وتُحاسَب الدقائق الإضافية بـ ${PHONE_OVERAGE_MAD} دراهم للدقيقة، دون ضريبة القيمة المضافة 20%؛ أما أسعار الخطط الحالية فهي في صفحة الأسعار.`,
          },
        ],
      },
    },
  },
  {
    slug: "ai-customer-service-morocco",
    copy: {
      en: {
        title: "AI customer service in Morocco",
        description:
          "AI agents that answer customers in Darija, Arabic, French and English across chat, email, WhatsApp and Moroccan phone numbers. Built and billed in Morocco.",
        h1: "AI customer service built for Morocco",
        intro:
          "Most support tools are designed for English and priced in dollars. Anselio is built for the way Moroccan customers actually write and call: Darija, French, Arabic and English, across WhatsApp, chat, email and a +212 phone line.",
        sections: [
          {
            h2: "One agent, every channel",
            body: "Customers do not stay in one place. They start on WhatsApp, check the website, then call. Anselio keeps one conversation history across all channels, so the agent — and your team — can see what was already said.",
            items: [
              "Website chat and a hosted help page",
              "WhatsApp, Instagram and Facebook Messenger",
              "Email and SMS on paid plans",
              "Inbound AI voice on Moroccan numbers",
            ],
          },
          {
            h2: "Darija is a first language, not an afterthought",
            body: "Darija is spoken more than it is written, and international models handle it unevenly. Anselio answers in Moroccan Arabic, Modern Standard Arabic, French or English, and follows the language the customer used.",
          },
          {
            h2: "Answers you can audit",
            body: "The agent answers from your own documents, FAQ pages and past conversations, using retrieval. When a request falls outside its guardrails, it hands the conversation to a teammate with the full transcript instead of guessing.",
          },
        ],
        faq: [
          {
            q: "Do I need a Moroccan phone number to start?",
            a: "No. Most teams start with website chat or WhatsApp, then add a Moroccan number on the Pro plan when they are ready for voice.",
          },
          {
            q: "How is pricing handled in Morocco?",
            a: "Plans are published in Moroccan dirham, excluding 20% VAT, with monthly billing and no lock-in. Annual billing takes 15% off.",
          },
        ],
      },
      fr: {
        title: "Service client IA au Maroc",
        description:
          "Des agents IA qui répondent en Darija, arabe, français et anglais sur le chat, l'e-mail, WhatsApp et les numéros marocains. Conçu et facturé au Maroc.",
        h1: "Le service client IA conçu pour le Maroc",
        intro:
          "La plupart des outils de support sont pensés pour l'anglais et facturés en dollars. Anselio est conçu pour la réalité marocaine : des clients qui écrivent et appellent en Darija, français, arabe et anglais, sur WhatsApp, le chat, l'e-mail et une ligne +212.",
        sections: [
          {
            h2: "Un seul agent, tous les canaux",
            body: "Les clients ne restent pas sur un canal. Ils commencent sur WhatsApp, consultent le site, puis appellent. Anselio conserve un historique unique sur tous les canaux, visible par l'agent comme par votre équipe.",
            items: [
              "Chat du site et page d'aide hébergée",
              "WhatsApp, Instagram et Facebook Messenger",
              "E-mail et SMS sur les plans payants",
              "Appels entrants IA sur numéros marocains",
            ],
          },
          {
            h2: "La Darija est une langue de premier rang",
            body: "La Darija se parle plus qu'elle ne s'écrit, et les modèles internationaux la traitent inégalement. Anselio répond en arabe marocain, arabe standard, français ou anglais, dans la langue utilisée par le client.",
          },
          {
            h2: "Des réponses vérifiables",
            body: "L'agent répond à partir de vos documents, pages FAQ et conversations passées, par recherche augmentée. Si une demande sort de ses garde-fous, il transfère à un collègue avec la transcription complète au lieu d'inventer.",
          },
        ],
        faq: [
          {
            q: "Faut-il un numéro marocain pour commencer ?",
            a: "Non. La plupart des équipes démarrent par le chat ou WhatsApp, puis ajoutent un numéro marocain avec le plan Pro.",
          },
          {
            q: "Comment fonctionnent les tarifs au Maroc ?",
            a: "Les forfaits sont publiés en dirham marocain, hors TVA 20 %, sans engagement. La facturation annuelle offre 15 % de réduction.",
          },
        ],
      },
      ar: {
        title: "خدمة عملاء بالذكاء الاصطناعي في المغرب",
        description:
          "وكلاء ذكاء اصطناعي يجيبون بالدارجة والعربية والفرنسية والإنجليزية عبر المحادثة والبريد وواتساب والأرقام المغربية. مصمم ومفوتر في المغرب.",
        h1: "خدمة عملاء بالذكاء الاصطناعي مصممة للمغرب",
        intro:
          "معظم أدوات الدعم مصممة للإنجليزية وتسعّر بالدولار. أنسيليو مبني للواقع المغربي: عملاء يكتبون ويتصلون بالدارجة والفرنسية والعربية والإنجليزية عبر واتساب والمحادثة والبريد وخط +212.",
        sections: [
          {
            h2: "وكيل واحد لكل القنوات",
            body: "لا يبقى العملاء في قناة واحدة. يبدأون على واتساب، يتصفحون الموقع، ثم يتصلون. يحتفظ أنسيليو بسجل محادثة واحد عبر كل القنوات، يراه الوكيل وفريقك.",
            items: [
              "محادثة الموقع وصفحة مساعدة مستضافة",
              "واتساب وإنستغرام وماسنجر",
              "البريد والرسائل النصية في الخطط المدفوعة",
              "مكالمات واردة بالذكاء الاصطناعي على أرقام مغربية",
            ],
          },
          {
            h2: "الدارجة لغة أساسية لا إضافة",
            body: "الدارجة تُتحدث أكثر مما تُكتب، والنماذج العالمية تتعامل معها بتفاوت. يجيب أنسيليو بالدارجة المغربية أو العربية الفصحى أو الفرنسية أو الإنجليزية، بلغة العميل.",
          },
          {
            h2: "إجابات قابلة للتحقق",
            body: "يجيب الوكيل من مستنداتك وصفحات الأسئلة والمحادثات السابقة عبر الاسترجاع. وإذا خرج الطلب عن حدوده، يحوّله إلى زميل مع النص الكامل بدل التخمين.",
          },
        ],
        faq: [
          {
            q: "هل أحتاج رقماً مغربياً للبدء؟",
            a: "لا. تبدأ معظم الفرق بالمحادثة أو واتساب، ثم تضيف رقماً مغربياً مع خطة Pro.",
          },
          {
            q: "كيف تتم الفوترة في المغرب؟",
            a: "الخطط معلنة بالدرهم المغربي دون ضريبة القيمة المضافة 20%، بفوترة شهرية دون التزام. الفوترة السنوية بخصم 15%.",
          },
        ],
      },
    },
  },
  {
    slug: "whatsapp-chatbot-darija",
    copy: {
      en: {
        title: "WhatsApp chatbot in Darija",
        description:
          "A WhatsApp AI agent that answers Moroccan customers in Darija, Arabic, French and English, books appointments, captures leads and hands off to a human.",
        h1: "WhatsApp chatbot that speaks Darija",
        intro:
          "WhatsApp is where most Moroccan conversations happen, and a menu of buttons is not a conversation. Anselio answers in Darija, Arabic, French or English, from your own content, and escalates to a person when needed.",
        sections: [
          {
            h2: "Built on your real content",
            body: "Add documents, FAQ pages and a help centre. The agent retrieves the relevant passages and answers from them, so it reflects your prices, policies and opening hours rather than generic model output.",
          },
          {
            h2: "It can do things, not only reply",
            body: "The agent can book an appointment, capture a lead, fill a form and look up an order or account through tools you configure.",
            items: [
              "Appointment booking and reminders",
              "Lead capture with structured fields",
              "Order and account status lookups",
            ],
          },
          {
            h2: "A human is always one word away",
            body: "If the customer asks for a person, or sentiment drops, the conversation moves to your inbox with the full history. The agent does not trap anyone in a loop.",
          },
        ],
        faq: [
          {
            q: "Is the bot allowed on my WhatsApp Business number?",
            a: "Anselio connects through Meta's WhatsApp Business platform. You keep your number and your business profile; the agent answers on top of it.",
          },
          {
            q: "Can it switch between Darija and French?",
            a: "Yes. It follows the language the customer writes in, and falls back to a human when confidence is low.",
          },
        ],
      },
      fr: {
        title: "Chatbot WhatsApp en Darija",
        description:
          "Un agent IA WhatsApp qui répond en Darija, arabe, français et anglais, prend des rendez-vous, capture des leads et transfère à un humain.",
        h1: "Un chatbot WhatsApp qui parle Darija",
        intro:
          "WhatsApp concentre la plupart des conversations marocaines, et un menu de boutons n'est pas une conversation. Anselio répond en Darija, arabe, français ou anglais, à partir de vos contenus, et transfère à un humain si nécessaire.",
        sections: [
          {
            h2: "Basé sur vos vrais contenus",
            body: "Ajoutez des documents, des pages FAQ et un centre d'aide. L'agent retrouve les passages pertinents et répond à partir d'eux : vos prix, vos politiques et vos horaires, pas la sortie générique d'un modèle.",
          },
          {
            h2: "Il agit, il ne répond pas seulement",
            body: "L'agent peut prendre un rendez-vous, capturer un lead, remplir un formulaire et consulter une commande ou un compte via les outils que vous configurez.",
            items: [
              "Prise de rendez-vous et rappels",
              "Capture de leads avec champs structurés",
              "Suivi de commande et de compte",
            ],
          },
          {
            h2: "Un humain toujours à un mot",
            body: "Si le client demande une personne, ou si le sentiment chute, la conversation passe dans votre boîte avec tout l'historique. L'agent n'enferme personne dans une boucle.",
          },
        ],
        faq: [
          {
            q: "Le bot est-il autorisé sur mon numéro WhatsApp Business ?",
            a: "Anselio se connecte via la plateforme WhatsApp Business de Meta. Vous gardez votre numéro et votre profil ; l'agent répond par-dessus.",
          },
          {
            q: "Peut-il passer de la Darija au français ?",
            a: "Oui. Il suit la langue du client et transfère à un humain si la confiance est faible.",
          },
        ],
      },
      ar: {
        title: "روبوت واتساب بالدارجة",
        description:
          "وكيل واتساب ذكي يجيب العملاء المغاربة بالدارجة والعربية والفرنسية والإنجليزية، ويحجز المواعيد ويجمع العملاء ويحوّل إلى موظف.",
        h1: "روبوت واتساب يتحدث الدارجة",
        intro:
          "واتساب هو مكان معظم المحادثات المغربية، وقائمة أزرار ليست محادثة. يجيب أنسيليو بالدارجة أو العربية أو الفرنسية أو الإنجليزية من محتواك، ويحوّل إلى إنسان عند الحاجة.",
        sections: [
          {
            h2: "مبني على محتواك الحقيقي",
            body: "أضف مستندات وصفحات أسئلة ومركز مساعدة. يسترجع الوكيل المقاطع المناسبة ويجيب منها، فتعكس أسعارك وسياساتك وساعات عملك لا إجابات عامة.",
          },
          {
            h2: "ينفذ ولا يرد فقط",
            body: "يمكن للوكيل حجز موعد وجمع عميل محتمل وتعبئة نموذج والاستعلام عن طلب أو حساب عبر الأدوات التي تضبطها.",
            items: [
              "حجز المواعيد والتذكيرات",
              "جمع العملاء المحتملين بحقول منظمة",
              "الاستعلام عن حالة الطلب والحساب",
            ],
          },
          {
            h2: "الموظف على بعد كلمة",
            body: "إذا طلب العميل موظفاً أو انخفض الانطباع، تنتقل المحادثة إلى صندوقك مع السجل الكامل. لا يحبس الوكيل أحداً في حلقة.",
          },
        ],
        faq: [
          {
            q: "هل يُسمح بالروبوت على رقم واتساب للأعمال؟",
            a: "يتصل أنسيليو عبر منصة WhatsApp Business من Meta. تحتفظ برقمك وملفك التجاري، ويجيب الوكيل فوقه.",
          },
          {
            q: "هل ينتقل بين الدارجة والفرنسية؟",
            a: "نعم. يتبع لغة العميل، ويحوّل إلى إنسان عند انخفاض الثقة.",
          },
        ],
      },
    },
  },
  {
    slug: "ai-phone-agent-morocco",
    copy: {
      en: {
        title: "AI voice agent on a Moroccan number",
        description:
          "An AI voice agent that answers inbound calls on a +212 number, speaks Darija, Arabic, French and English, and hands off to your team with the transcript.",
        h1: "AI voice agent for Moroccan businesses",
        intro:
          "Phone support in Morocco still means waiting music and a keypad menu. Anselio answers the call, understands the request in Darija or French, and resolves it — or transfers it with context.",
        sections: [
          {
            h2: "A real +212 number",
            body: "On the Pro plan Anselio provisions a Moroccan number and includes 300 AI voice minutes per month. Extra minutes, concurrent lines and additional numbers are ordered through sales.",
          },
          {
            h2: "Natural conversation, not a menu",
            body: "Callers can interrupt, change their mind and speak naturally. The agent answers briefly — one to three sentences — because long answers are bad on the phone.",
          },
          {
            h2: "Sensitive data stays off the recording",
            body: "PINs and card numbers should never be spoken. The agent routes sensitive input to the keypad where the flow requires it, and every call starts with a recording consent prompt.",
          },
        ],
        faq: [
          {
            q: "What is an AI voice agent?",
            a: "An AI voice agent answers a phone call in natural language: it hears the request, handles it and replies, instead of walking the caller through a keypad menu.",
          },
          {
            q: "How much does an AI voice agent cost in Morocco?",
            a: "The voice agent is part of the Anselio platform. A Moroccan number and voice minutes are a telephony add-on available on Pro and Enterprise; current prices are on the pricing page.",
          },
          {
            q: "Can I keep my existing business number?",
            a: "You can forward your current line to the Anselio number through your carrier, or use the provisioned +212 number directly.",
          },
          {
            q: "What happens when the agent cannot help?",
            a: "It transfers the call, or takes a message and creates a follow-up, with the transcript attached for your team.",
          },
        ],
      },
      fr: {
        title: "Agent vocal IA au Maroc : votre numéro +212",
        description:
          "Un agent vocal IA au Maroc qui répond aux appels entrants sur un numéro +212, parle darija, arabe, français et anglais, et transfère avec la transcription complète.",
        h1: "Un agent vocal IA au Maroc",
        intro:
          "Un agent vocal IA au Maroc remplace la musique d'attente et le menu à touches : il décroche, comprend la demande en darija ou en français, et la résout — ou la transfère avec le contexte.",
        sections: [
          {
            h2: "Un vrai numéro +212",
            body: "Avec le plan Pro, Anselio fournit un numéro marocain et inclut 300 minutes vocales IA par mois. Les minutes supplémentaires, lignes simultanées et numéros additionnels passent par l'équipe commerciale.",
          },
          {
            h2: "Une conversation, pas un menu",
            body: "L'appelant peut interrompre, changer d'avis et parler naturellement. L'agent répond brièvement — une à trois phrases — car les longues réponses sont mauvaises au téléphone.",
          },
          {
            h2: "Les données sensibles hors de l'enregistrement",
            body: "Les codes PIN et numéros de carte ne doivent jamais être dictés. L'agent renvoie la saisie sensible vers le clavier lorsque le parcours l'exige, et chaque appel commence par un message de consentement à l'enregistrement.",
          },
        ],
        faq: [
          {
            q: "Qu'est-ce qu'un agent vocal IA ?",
            a: "Un agent vocal IA est un programme qui répond à un appel téléphonique en langage naturel : il comprend la demande, la traite et répond, au lieu de faire défiler un menu à touches.",
          },
          {
            q: "Combien coûte un agent vocal IA au Maroc ?",
            a: "L'agent vocal fait partie de la plateforme Anselio. Le numéro marocain et les minutes vocales sont une option téléphonie réservée aux plans Pro et Enterprise ; les tarifs à jour sont sur la page des tarifs.",
          },
          {
            q: "Puis-je garder mon numéro actuel ?",
            a: "Vous pouvez renvoyer votre ligne vers le numéro Anselio via votre opérateur, ou utiliser directement le numéro +212 fourni.",
          },
          {
            q: "Que se passe-t-il si l'agent ne peut pas aider ?",
            a: "Il transfère l'appel, ou prend un message et crée un suivi avec la transcription pour votre équipe.",
          },
        ],
      },
      ar: {
        title: "وكيل صوتي بالذكاء الاصطناعي في المغرب",
        description:
          "وكيل صوتي بالذكاء الاصطناعي يجيب المكالمات الواردة على رقم +212، يتحدث الدارجة والعربية والفرنسية والإنجليزية، ويحوّل مع النص الكامل.",
        h1: "وكيل صوتي بالذكاء الاصطناعي في المغرب",
        intro:
          "الدعم الهاتفي في المغرب يعني غالباً موسيقى انتظار وقائمة أزرار. يرد أنسيليو على المكالمة، ويفهم الطلب بالدارجة أو الفرنسية، ويحله أو يحوّله مع السياق.",
        sections: [
          {
            h2: "رقم +212 حقيقي",
            body: "مع خطة Pro يوفر أنسيليو رقماً مغربياً ويشمل 300 دقيقة صوتية شهرياً. الدقائق الإضافية والخطوط المتزامنة والأرقام الإضافية تُطلب عبر المبيعات.",
          },
          {
            h2: "محادثة طبيعية لا قائمة",
            body: "يمكن للمتصل المقاطعة وتغيير رأيه والتحدث بشكل طبيعي. يجيب الوكيل باختصار، من جملة إلى ثلاث، لأن الإجابات الطويلة سيئة على الهاتف.",
          },
          {
            h2: "البيانات الحساسة بعيداً عن التسجيل",
            body: "لا تُقال رموز PIN وأرقام البطاقات صوتياً. يوجّه الوكيل الإدخال الحساس إلى لوحة المفاتيح عند الحاجة، وتبدأ كل مكالمة بإشعار الموافقة على التسجيل.",
          },
        ],
        faq: [
          {
            q: "ما هو الوكيل الصوتي بالذكاء الاصطناعي؟",
            a: "الوكيل الصوتي بالذكاء الاصطناعي برنامج يجيب على مكالمة هاتفية بلغة طبيعية: يفهم الطلب ويتعامل معه ويجيب، بدلاً من تمرير المتصل عبر قائمة أزرار.",
          },
          {
            q: "كم تكلفة الوكيل الصوتي بالذكاء الاصطناعي في المغرب؟",
            a: "الوكيل الصوتي جزء من منصة أنسيليو. الرقم المغربي والدقائق الصوتية إضافة هاتفية متاحة في خطتي Pro وEnterprise؛ الأسعار الحالية في صفحة الأسعار.",
          },
          {
            q: "هل أحتفظ برقمي الحالي؟",
            a: "يمكنك تحويل خطك الحالي إلى رقم أنسيليو عبر مشغلك، أو استخدام رقم +212 الموفَّر مباشرة.",
          },
          {
            q: "ماذا يحدث إذا لم يستطع الوكيل المساعدة؟",
            a: "يحوّل المكالمة، أو يأخذ رسالة وينشئ متابعة مع النص الكامل لفريقك.",
          },
        ],
      },
    },
  },
  {
    slug: "ecommerce",
    copy: {
      en: {
        title: "AI customer support for e-commerce",
        description:
          "Answer order, delivery and return questions on WhatsApp, chat and email in Darija, French, Arabic and English — without growing the support queue.",
        h1: "AI support for online stores",
        intro:
          "Most e-commerce support is the same five questions asked all day: where is my order, can I return this, do you deliver to my city, what size, and is it in stock. Anselio answers them from your own data.",
        sections: [
          {
            h2: "Fewer repetitive tickets",
            body: "Connect your FAQ, delivery policy and product documents. The agent answers instantly on WhatsApp and the website, including outside business hours.",
          },
          {
            h2: "Connected to the tools you already use",
            body: "Order and account lookups run through tools you configure, and the REST API covers custom flows. Shopify and WordPress integrations are available.",
            items: [
              "Order status and tracking",
              "Returns and exchange policy",
              "Delivery zones and costs",
              "Lead capture for back-in-stock and offers",
            ],
          },
          {
            h2: "Escalation that keeps the sale",
            body: "When a conversation needs judgement, it moves to an agent with the full history, so the customer does not repeat themselves — the moment where most carts are abandoned.",
          },
        ],
        faq: [
          {
            q: "Does it work with my store platform?",
            a: "Anselio integrates with Shopify and WordPress, and exposes a REST API for custom storefronts.",
          },
          {
            q: "Can it answer in Darija?",
            a: "Yes. Darija, Modern Standard Arabic, French and English are supported in the same agent.",
          },
        ],
      },
      fr: {
        title: "Support client IA pour l'e-commerce",
        description:
          "Répondez aux questions de commande, livraison et retour sur WhatsApp, le chat et l'e-mail en Darija, français, arabe et anglais.",
        h1: "Le support IA pour les boutiques en ligne",
        intro:
          "Le support e-commerce, ce sont souvent les mêmes cinq questions toute la journée : où est ma commande, puis-je retourner ce produit, livrez-vous dans ma ville, quelle taille, est-ce en stock. Anselio y répond à partir de vos données.",
        sections: [
          {
            h2: "Moins de tickets répétitifs",
            body: "Connectez votre FAQ, votre politique de livraison et vos documents produits. L'agent répond instantanément sur WhatsApp et le site, y compris hors horaires.",
          },
          {
            h2: "Connecté à vos outils",
            body: "La consultation de commande et de compte passe par les outils que vous configurez, et l'API REST couvre les flux sur mesure. Les intégrations Shopify et WordPress sont disponibles.",
            items: [
              "Statut et suivi de commande",
              "Politique de retour et d'échange",
              "Zones et frais de livraison",
              "Capture de leads pour réassort et offres",
            ],
          },
          {
            h2: "Une escalade qui sauve la vente",
            body: "Quand une conversation demande du jugement, elle passe à un agent avec l'historique complet : le client ne répète pas, et le panier n'est pas abandonné.",
          },
        ],
        faq: [
          {
            q: "Est-ce compatible avec ma plateforme ?",
            a: "Anselio s'intègre à Shopify et WordPress, et expose une API REST pour les vitrines sur mesure.",
          },
          {
            q: "Peut-il répondre en Darija ?",
            a: "Oui. Darija, arabe standard, français et anglais sont pris en charge dans le même agent.",
          },
        ],
      },
      ar: {
        title: "دعم العملاء بالذكاء الاصطناعي للتجارة الإلكترونية",
        description:
          "أجب عن أسئلة الطلب والتوصيل والإرجاع على واتساب والمحادثة والبريد بالدارجة والفرنسية والعربية والإنجليزية.",
        h1: "دعم ذكي للمتاجر الإلكترونية",
        intro:
          "دعم التجارة الإلكترونية غالباً هو الأسئلة الخمسة نفسها طوال اليوم: أين طلبي، هل يمكنني الإرجاع، هل توصلون إلى مدينتي، ما المقاس، هل المنتج متوفر. يجيب أنسيليو من بياناتك.",
        sections: [
          {
            h2: "تذاكر متكررة أقل",
            body: "اربط الأسئلة الشائعة وسياسة التوصيل ومستندات المنتجات. يجيب الوكيل فوراً على واتساب والموقع، حتى خارج ساعات العمل.",
          },
          {
            h2: "متصل بأدواتك",
            body: "الاستعلام عن الطلب والحساب يجري عبر أدوات تضبطها، وتغطي واجهة REST التدفقات المخصصة. تكاملات Shopify وWordPress متاحة.",
            items: [
              "حالة الطلب والتتبع",
              "سياسة الإرجاع والاستبدال",
              "مناطق وأسعار التوصيل",
              "جمع العملاء للعروض وتوفر المنتج",
            ],
          },
          {
            h2: "تحويل يحفظ البيع",
            body: "عندما تحتاج المحادثة إلى حكم بشري، تنتقل إلى موظف مع السجل الكامل، فلا يكرر العميل كلامه وتُحفظ السلة.",
          },
        ],
        faq: [
          {
            q: "هل يعمل مع منصتي؟",
            a: "يتكامل أنسيليو مع Shopify وWordPress، ويوفر واجهة REST للمتاجر المخصصة.",
          },
          {
            q: "هل يجيب بالدارجة؟",
            a: "نعم. الدارجة والعربية الفصحى والفرنسية والإنجليزية في الوكيل نفسه.",
          },
        ],
      },
    },
  },
  {
    slug: "clinics",
    copy: {
      en: {
        title: "AI receptionist for clinics",
        description:
          "Answer appointment requests, opening hours and preparation questions in Darija and French, on WhatsApp, chat and a Moroccan phone line.",
        h1: "AI receptionist for clinics and practices",
        intro:
          "A clinic's front desk answers the same questions between patients: availability, hours, directions, what to bring, whether the doctor takes this case. Anselio handles them without adding staff.",
        sections: [
          {
            h2: "Appointments without the phone tag",
            body: "The agent collects the reason for the visit, the preferred time and the contact details, then books or queues the request for your team.",
          },
          {
            h2: "Sensitive by design",
            body: "Medical details are personal data. Access is role-based, data is encrypted, and the conversation can move to a human at any point. Anselio is not a diagnostic tool and does not give medical advice.",
          },
          {
            h2: "Arabic, French and Darija",
            body: "Patients choose their language. The agent follows it, which matters most for older patients and for callers who are not comfortable in French.",
          },
        ],
        faq: [
          {
            q: "Can it book directly into my calendar?",
            a: "Yes, through a calendar integration or a custom tool. If your system has no API, the agent collects the request and your team confirms.",
          },
          {
            q: "Is patient data used to train models?",
            a: "No. Customer data is not used to train public models, and access is role-based.",
          },
        ],
      },
      fr: {
        title: "Réceptionniste IA pour cliniques",
        description:
          "Répondez aux demandes de rendez-vous, horaires et questions de préparation en Darija et français, sur WhatsApp, le chat et une ligne marocaine.",
        h1: "Une réceptionniste IA pour les cliniques",
        intro:
          "L'accueil d'une clinique répond aux mêmes questions entre deux patients : disponibilités, horaires, accès, documents à apporter, si le médecin prend ce cas. Anselio s'en charge sans ajouter de personnel.",
        sections: [
          {
            h2: "Des rendez-vous sans parties de téléphone",
            body: "L'agent recueille le motif, le créneau souhaité et les coordonnées, puis réserve ou met la demande en file pour votre équipe.",
          },
          {
            h2: "Le sensible par conception",
            body: "Les détails médicaux sont des données personnelles. L'accès est basé sur les rôles, les données chiffrées, et la conversation peut passer à un humain à tout moment. Anselio n'est pas un outil de diagnostic et ne donne pas de conseil médical.",
          },
          {
            h2: "Arabe, français et Darija",
            body: "Les patients choisissent leur langue. L'agent la suit, ce qui compte surtout pour les patients âgés et ceux qui ne sont pas à l'aise en français.",
          },
        ],
        faq: [
          {
            q: "Peut-il réserver directement dans mon agenda ?",
            a: "Oui, via une intégration calendrier ou un outil sur mesure. Sans API, l'agent recueille la demande et votre équipe confirme.",
          },
          {
            q: "Les données patients servent-elles à entraîner des modèles ?",
            a: "Non. Les données clients ne servent pas à entraîner des modèles publics, et l'accès est basé sur les rôles.",
          },
        ],
      },
      ar: {
        title: "موظف استقبال ذكي للعيادات",
        description:
          "أجب عن طلبات المواعيد وساعات العمل وأسئلة التحضير بالدارجة والفرنسية عبر واتساب والمحادثة وخط مغربي.",
        h1: "موظف استقبال ذكي للعيادات",
        intro:
          "يجيب استقبال العيادة عن الأسئلة نفسها بين مريض وآخر: المواعيد المتاحة، الساعات، الوصول، ما يجب إحضاره، وهل يقبل الطبيب الحالة. يتولى أنسيليو ذلك دون زيادة الموظفين.",
        sections: [
          {
            h2: "مواعيد دون مكالمات متكررة",
            body: "يجمع الوكيل سبب الزيارة والوقت المفضل وبيانات التواصل، ثم يحجز أو يضع الطلب في قائمة فريقك.",
          },
          {
            h2: "حساسية من التصميم",
            body: "التفاصيل الطبية بيانات شخصية. الوصول حسب الأدوار، والبيانات مشفرة، ويمكن تحويل المحادثة إلى إنسان في أي وقت. أنسيليو ليس أداة تشخيص ولا يقدم نصيحة طبية.",
          },
          {
            h2: "العربية والفرنسية والدارجة",
            body: "يختار المرضى لغتهم ويتبعها الوكيل، وهذا مهم خصوصاً لكبار السن ولمن لا يرتاحون للفرنسية.",
          },
        ],
        faq: [
          {
            q: "هل يحجز مباشرة في تقويمي؟",
            a: "نعم، عبر تكامل تقويم أو أداة مخصصة. وإذا لم يكن لنظامك واجهة، يجمع الوكيل الطلب ويؤكده فريقك.",
          },
          {
            q: "هل تُستخدم بيانات المرضى لتدريب النماذج؟",
            a: "لا. لا تُستخدم بيانات العملاء لتدريب نماذج عامة، والوصول حسب الأدوار.",
          },
        ],
      },
    },
  },
  {
    slug: "hotels",
    copy: {
      en: {
        title: "AI guest messaging for hotels",
        description:
          "Answer guest questions in Darija, Arabic, French and English on WhatsApp, chat and email — from check-in times to stay requests — and hand off when needed.",
        h1: "AI guest messaging for hotels and riads",
        intro:
          "Guests ask the same things at every hour: check-in time, parking, airport transfer, breakfast, late checkout, directions. Anselio answers across WhatsApp, chat and email, in the guest's language.",
        sections: [
          {
            h2: "One thread per guest",
            body: "A guest who messages on WhatsApp, then emails, keeps one history. Your team sees the whole conversation before replying.",
          },
          {
            h2: "Stay requests, not just FAQs",
            body: "The agent collects arrival time, transfer details and special requests, and passes them to reception with the structure your team needs.",
            items: [
              "Arrival and departure times",
              "Airport transfer requests",
              "Breakfast, parking and facilities",
              "Late checkout and special occasions",
            ],
          },
          {
            h2: "Human when it matters",
            body: "Complaints and anything with money attached go to a person quickly. The agent is there to absorb volume, not to argue with a guest.",
          },
        ],
        faq: [
          {
            q: "Does it work for a small riad?",
            a: "Yes. The Starter plan covers WhatsApp, Instagram, Messenger, email and website chat for up to two agents, with no setup fee.",
          },
          {
            q: "Can it answer in the guest's language?",
            a: "It handles Darija, Modern Standard Arabic, French and English, and follows the language the guest uses.",
          },
        ],
      },
      fr: {
        title: "Messagerie client IA pour hôtels",
        description:
          "Répondez aux questions des clients en Darija, arabe, français et anglais sur WhatsApp, le chat et l'e-mail — de l'heure d'arrivée aux demandes de séjour.",
        h1: "Messagerie client IA pour hôtels et riads",
        intro:
          "Les clients posent les mêmes questions à toute heure : heure d'arrivée, parking, transfert aéroport, petit-déjeuner, départ tardif, itinéraire. Anselio répond sur WhatsApp, le chat et l'e-mail, dans la langue du client.",
        sections: [
          {
            h2: "Un fil par client",
            body: "Un client qui écrit sur WhatsApp puis par e-mail garde un historique unique. Votre équipe voit toute la conversation avant de répondre.",
          },
          {
            h2: "Des demandes de séjour, pas seulement des FAQ",
            body: "L'agent recueille l'heure d'arrivée, les détails de transfert et les demandes spéciales, puis les transmet à la réception dans le format utile.",
            items: [
              "Heures d'arrivée et de départ",
              "Demandes de transfert aéroport",
              "Petit-déjeuner, parking et équipements",
              "Départ tardif et occasions spéciales",
            ],
          },
          {
            h2: "Un humain quand il faut",
            body: "Les réclamations et tout ce qui touche à l'argent passent vite à une personne. L'agent absorbe le volume, il ne discute pas avec un client.",
          },
        ],
        faq: [
          {
            q: "Est-ce adapté à un petit riad ?",
            a: "Oui. Le plan Starter couvre WhatsApp, Instagram, Messenger, l'e-mail et le chat du site pour deux agents, sans frais d'installation.",
          },
          {
            q: "Peut-il répondre dans la langue du client ?",
            a: "Il gère la Darija, l'arabe standard, le français et l'anglais, et suit la langue utilisée.",
          },
        ],
      },
      ar: {
        title: "مراسلة الضيوف بالذكاء الاصطناعي للفنادق",
        description:
          "أجب عن أسئلة الضيوف بالدارجة والعربية والفرنسية والإنجليزية على واتساب والمحادثة والبريد، من وقت الوصول إلى طلبات الإقامة.",
        h1: "مراسلة ضيوف ذكية للفنادق والرياضات",
        intro:
          "يطرح الضيوف الأسئلة نفسها في كل ساعة: وقت الوصول، الوقوف، النقل من المطار، الفطور، المغادرة المتأخرة، الاتجاهات. يجيب أنسيليو على واتساب والمحادثة والبريد بلغة الضيف.",
        sections: [
          {
            h2: "سلسلة واحدة لكل ضيف",
            body: "الضيف الذي يراسل عبر واتساب ثم البريد يحتفظ بسجل واحد. يرى فريقك المحادثة كاملة قبل الرد.",
          },
          {
            h2: "طلبات إقامة لا أسئلة شائعة فقط",
            body: "يجمع الوكيل وقت الوصول وتفاصيل النقل والطلبات الخاصة، ثم يمررها إلى الاستقبال بالشكل الذي يحتاجه فريقك.",
            items: [
              "أوقات الوصول والمغادرة",
              "طلبات النقل من المطار",
              "الفطور والوقوف والمرافق",
              "المغادرة المتأخرة والمناسبات",
            ],
          },
          {
            h2: "إنسان عند الحاجة",
            body: "الشكاوى وكل ما يتعلق بالمال ينتقل بسرعة إلى إنسان. الوكيل موجود لاستيعاب الحجم لا للجدال مع ضيف.",
          },
        ],
        faq: [
          {
            q: "هل يناسب رياضاً صغيراً؟",
            a: "نعم. تغطي خطة Starter واتساب وإنستغرام وماسنجر والبريد ومحادثة الموقع لوكيلين، دون رسوم إعداد.",
          },
          {
            q: "هل يجيب بلغة الضيف؟",
            a: "يتعامل بالدارجة والعربية الفصحى والفرنسية والإنجليزية، ويتبع لغة الضيف.",
          },
        ],
      },
    },
  },
];

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((solution) => solution.slug === slug);
}
