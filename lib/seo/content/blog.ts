import type { BlogPost, BlogPostCopy, HubCopy } from "@/lib/seo/content/types";

/**
 * Blog copy. Same pattern as the solution pages: typed modules, one block per locale.
 *
 * Claims stay inside what is visible on the site (channels, languages, plans). No
 * customer numbers, no prices and no competitor claims are invented here.
 */
export const BLOG_HUB: Record<"fr" | "en" | "ar", HubCopy> = {
  en: {
    title: "Blog: AI customer service in Morocco",
    description:
      "Practical notes on multilingual AI support: Darija, WhatsApp, phone agents, human handoff and what it costs to run in Morocco.",
    h1: "Notes on AI customer service",
    intro:
      "Short, practical writing on multilingual support, channel strategy and running AI agents in Moroccan businesses. No product announcements.",
  },
  fr: {
    title: "Blog : service client IA au Maroc",
    description:
      "Notes pratiques sur le support client multilingue : darija, WhatsApp, agents vocaux, transfert humain et coûts au Maroc.",
    h1: "Notes sur le service client IA",
    intro:
      "Des textes courts et pratiques sur le support multilingue, le choix des canaux et l'exploitation d'agents IA dans les entreprises marocaines. Sans annonces produit.",
  },
  ar: {
    title: "المدونة: خدمة العملاء بالذكاء الاصطناعي في المغرب",
    description:
      "ملاحظات عملية حول الدعم متعدد اللغات: الدارجة، واتساب، الوكلاء الصوتيون، التحويل إلى موظف بشري، والتكلفة في المغرب.",
    h1: "ملاحظات حول خدمة العملاء بالذكاء الاصطناعي",
    intro:
      "نصوص قصيرة وعملية عن الدعم متعدد اللغات، واختيار القنوات، وتشغيل وكلاء الذكاء الاصطناعي في الشركات المغربية. دون إعلانات عن المنتج.",
  },
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "darija-arabic-french-english-ai-agent",
    published: "2026-11-12",
    updated: "2026-12-01",
    copy: {
      en: {
        title: "One AI agent in Darija, Arabic, French and English",
        description:
          "How a multilingual AI agent handles Moroccan conversations that switch between Darija, Modern Standard Arabic, French and English without losing context.",
        h1: "One AI agent, four languages",
        intro:
          "Moroccan support conversations rarely stay in one language. A customer opens in Darija, quotes a price in French, then writes the address in Arabic. The agent has to follow all of it.",
        tags: ["Multilingual AI", "Darija", "Voice"],
        sections: [
          {
            id: "why-languages-switch",
            h2: "Why conversations switch language",
            body: [
              "Most customers do not choose a language and stay there. They write the way they speak: Darija for the emotional part, French for anything technical, Arabic for names and addresses, English for product terms.",
              "An agent that asks a customer to choose a language breaks the conversation before it starts. The agent should detect the language per message and keep the earlier context, so the customer never repeats themselves.",
            ],
          },
          {
            id: "darija-is-not-msa",
            h2: "Darija is not Modern Standard Arabic",
            body: [
              "Darija has its own vocabulary, its own rhythm and no single spelling. The same sentence can arrive in Arabic script, Latin script, or a mix of both. Training only on Modern Standard Arabic produces answers that are grammatically correct and socially wrong.",
              "The practical approach is to accept both scripts, answer in the script the customer used, and keep sentences short enough that one misread word does not change the meaning.",
            ],
            items: [
              "Accept Arabic and Latin script for the same word.",
              "Answer in the language of the last message, not the first.",
              "Keep voice answers to one or two sentences.",
            ],
          },
          {
            id: "voice-and-text",
            h2: "Voice and text fail differently",
            body: [
              "On WhatsApp a customer can re-read a message; on a phone call they cannot. Voice adds accent, background noise and the risk of a wrong digit in a phone number.",
              "That is why voice flows need shorter answers, explicit confirmation before actions, and a keypad path for anything sensitive. Text flows can carry links, order summaries and structured choices. One knowledge base should power both, but the wording should not be copied between them.",
            ],
          },
          {
            id: "human-handoff",
            h2: "Escalation is part of the language model",
            body: [
              "The hardest sentence in Darija support is \"I want a human\". A good agent recognises it in all four languages, in voice and text, and transfers with the full transcript instead of asking the customer to explain again.",
              "It should also escalate on low confidence, repeated failed attempts, and anything involving money, health or a complaint.",
            ],
          },
          {
            id: "measure-per-language",
            h2: "Measure each language separately",
            body: [
              "A single resolution rate hides the language that is failing. Track containment, escalation and satisfaction per language and per channel.",
              "If Darija resolves at 40% while French resolves at 75%, the problem is the training data, not the channel.",
            ],
          },
        ],
        takeaway:
          "A multilingual agent is not four bots stitched together. It is one conversation that is allowed to change language.",
        faq: [
          {
            q: "Does Anselio understand Darija, or only Modern Standard Arabic?",
            a: "Darija, in Arabic and Latin script, plus Modern Standard Arabic, French and English. The agent answers in the language of the customer's last message.",
          },
          {
            q: "What happens when the agent is not sure?",
            a: "It offers a human transfer and passes the full transcript, so the customer does not repeat the request.",
          },
          {
            q: "Can the same agent handle phone, WhatsApp and email?",
            a: "Yes. Voice, WhatsApp, chat and email share one knowledge base, so a fix to an answer applies to every channel.",
          },
        ],
        links: [
          { href: "/solutions/whatsapp-chatbot-darija", label: "WhatsApp agent in Darija" },
          { href: "/solutions/ai-phone-agent-morocco", label: "AI phone agent on Moroccan numbers" },
          { href: "/solutions/voice-chat-maroc", label: "Voice chat in Morocco (Maroc)" },
        ],
      },
      fr: {
        title: "Un agent IA en darija, arabe, français et anglais",
        description:
          "Comment un agent IA multilingue gère les conversations marocaines qui passent de la darija à l'arabe, au français et à l'anglais sans perdre le contexte.",
        h1: "Un agent, quatre langues",
        intro:
          "Les conversations du service client marocain restent rarement dans une seule langue. Un client commence en darija, cite un prix en français, puis donne son adresse en arabe. L'agent doit suivre.",
        tags: ["IA multilingue", "Darija", "Voix"],
        sections: [
          {
            id: "why-languages-switch",
            h2: "Pourquoi la conversation change de langue",
            body: [
              "La plupart des clients ne choisissent pas une langue pour s'y tenir. Ils écrivent comme ils parlent : la darija pour l'émotionnel, le français pour la technique, l'arabe pour les noms et les adresses, l'anglais pour les termes produit.",
              "Un agent qui demande de choisir une langue casse la conversation avant qu'elle commence. Il doit détecter la langue à chaque message et conserver le contexte précédent, pour que le client n'ait jamais à se répéter.",
            ],
          },
          {
            id: "darija-is-not-msa",
            h2: "La darija n'est pas l'arabe standard",
            body: [
              "La darija a son vocabulaire, son rythme et aucune orthographe unique. La même phrase arrive en caractères arabes, en caractères latins, ou mélangée. Un modèle entraîné uniquement sur l'arabe standard produit des réponses grammaticalement correctes et socialement à côté.",
              "L'approche pratique : accepter les deux écritures, répondre dans celle utilisée par le client, et garder des phrases assez courtes pour qu'un mot mal compris ne change pas le sens.",
            ],
            items: [
              "Accepter les caractères arabes et latins pour le même mot.",
              "Répondre dans la langue du dernier message, pas du premier.",
              "Limiter les réponses vocales à une ou deux phrases.",
            ],
          },
          {
            id: "voice-and-text",
            h2: "La voix et l'écrit échouent différemment",
            body: [
              "Sur WhatsApp, un client peut relire un message ; au téléphone, non. La voix ajoute l'accent, le bruit de fond et le risque d'un chiffre erroné dans un numéro.",
              "Les parcours vocaux doivent donc être plus courts, confirmer explicitement avant chaque action, et proposer le clavier pour toute donnée sensible. Les parcours écrits peuvent porter des liens, des récapitulatifs de commande et des choix structurés. Une seule base de connaissances doit alimenter les deux, mais la formulation ne se copie pas.",
            ],
          },
          {
            id: "human-handoff",
            h2: "Le transfert fait partie du modèle",
            body: [
              "La phrase la plus difficile en darija est « je veux parler à quelqu'un ». Un bon agent la reconnaît dans les quatre langues, à l'écrit comme à l'oral, et transfère avec la transcription complète plutôt que de demander au client de tout réexpliquer.",
              "Il doit aussi escalader en cas de faible confiance, d'échecs répétés, et dès qu'il s'agit d'argent, de santé ou d'une réclamation.",
            ],
          },
          {
            id: "measure-per-language",
            h2: "Mesurer chaque langue séparément",
            body: [
              "Un taux de résolution global cache la langue qui échoue. Suivez la résolution, l'escalade et la satisfaction par langue et par canal.",
              "Si la darija résout 40 % des demandes quand le français en résout 75 %, le problème vient des données d'entraînement, pas du canal.",
            ],
          },
        ],
        takeaway:
          "Un agent multilingue n'est pas quatre bots cousus ensemble. C'est une seule conversation qui a le droit de changer de langue.",
        faq: [
          {
            q: "Anselio comprend-il la darija ou seulement l'arabe standard ?",
            a: "La darija, en écriture arabe et latine, ainsi que l'arabe standard, le français et l'anglais. L'agent répond dans la langue du dernier message du client.",
          },
          {
            q: "Que se passe-t-il quand l'agent n'est pas sûr ?",
            a: "Il propose un transfert vers un humain et transmet la transcription complète, pour que le client ne répète pas sa demande.",
          },
          {
            q: "Le même agent gère-t-il le téléphone, WhatsApp et l'e-mail ?",
            a: "Oui. Voix, WhatsApp, chat et e-mail partagent une seule base de connaissances : une correction s'applique à tous les canaux.",
          },
        ],
        links: [
          { href: "/solutions/whatsapp-chatbot-darija", label: "Agent WhatsApp en darija" },
          { href: "/solutions/ai-phone-agent-morocco", label: "Agent vocal sur numéros marocains" },
          { href: "/solutions/voice-chat-maroc", label: "Voice chat au Maroc" },
        ],
      },
      ar: {
        title: "وكيل ذكاء اصطناعي واحد بالدارجة والعربية والفرنسية والإنجليزية",
        description:
          "كيف يتعامل وكيل ذكاء اصطناعي متعدد اللغات مع المحادثات المغربية التي تنتقل بين الدارجة والعربية الفصحى والفرنسية والإنجليزية دون فقدان السياق.",
        h1: "وكيل واحد، أربع لغات",
        intro:
          "نادراً ما تبقى محادثات الدعم المغربية بلغة واحدة. يبدأ العميل بالدارجة، ثم يذكر السعر بالفرنسية، ويكتب العنوان بالعربية. على الوكيل أن يتابع كل ذلك.",
        tags: ["ذكاء اصطناعي متعدد اللغات", "الدارجة", "الصوت"],
        sections: [
          {
            id: "why-languages-switch",
            h2: "لماذا تتبدل اللغة داخل المحادثة",
            body: [
              "معظم العملاء لا يختارون لغة واحدة ويلتزمون بها. يكتبون كما يتحدثون: الدارجة للجانب العاطفي، والفرنسية للتفاصيل التقنية، والعربية للأسماء والعناوين، والإنجليزية للمصطلحات.",
              "الوكيل الذي يطلب من العميل اختيار اللغة يقطع المحادثة قبل أن تبدأ. عليه أن يتعرف على لغة كل رسالة ويحتفظ بالسياق السابق، حتى لا يضطر العميل إلى التكرار.",
            ],
          },
          {
            id: "darija-is-not-msa",
            h2: "الدارجة ليست العربية الفصحى",
            body: [
              "للدارجة مفرداتها وإيقاعها، ولا إملاء موحد لها. قد تصل الجملة نفسها بالحرف العربي أو اللاتيني أو بمزيج منهما. النموذج المدرَّب على الفصحى فقط يعطي إجابات صحيحة نحوياً وغير مناسبة اجتماعياً.",
              "الطريقة العملية: قبول الكتابتين، والرد بالكتابة التي استخدمها العميل، وإبقاء الجمل قصيرة بما يكفي حتى لا يغيّر كلمةً مقروءة خطأً المعنى.",
            ],
            items: [
              "اقبل الحرف العربي واللاتيني للكلمة نفسها.",
              "أجب بلغة الرسالة الأخيرة، لا الأولى.",
              "اجعل الردود الصوتية في جملة أو جملتين.",
            ],
          },
          {
            id: "voice-and-text",
            h2: "الصوت والنص يفشلان بطريقتين مختلفتين",
            body: [
              "في واتساب يستطيع العميل إعادة قراءة الرسالة، وفي المكالمة لا يستطيع. يضيف الصوت اللهجة والضجيج وخطر خطأ في رقم الهاتف.",
              "لذلك تحتاج مسارات الصوت إلى ردود أقصر وتأكيد صريح قبل كل إجراء ومسار لوحة المفاتيح للبيانات الحساسة. أما المسارات النصية فتحمل الروابط وملخصات الطلبات والخيارات المنظمة. قاعدة معرفة واحدة تغذي الاثنين، لكن الصياغة لا تُنسخ بينهما.",
            ],
          },
          {
            id: "human-handoff",
            h2: "التحويل إلى موظف بشري جزء من النموذج",
            body: [
              "أصعب جملة في دعم الدارجة هي «بغيت نهضر مع شي واحد». الوكيل الجيد يتعرف عليها باللغات الأربع، صوتاً وكتابةً، ويحوّل المكالمة مع النص الكامل بدل أن يطلب من العميل إعادة الشرح.",
              "عليه أيضاً أن يحوّل عند انخفاض الثقة أو تكرار المحاولات الفاشلة، وفي أي موضوع يتعلق بالمال أو الصحة أو الشكاوى.",
            ],
          },
          {
            id: "measure-per-language",
            h2: "قِس كل لغة على حدة",
            body: [
              "معدل حل واحد يخفي اللغة التي تفشل. تتبّع نسبة الحل والتحويل والرضا لكل لغة وكل قناة.",
              "إذا حُلّت 40% من محادثات الدارجة مقابل 75% بالفرنسية، فالمشكلة في بيانات التدريب لا في القناة.",
            ],
          },
        ],
        takeaway:
          "الوكيل متعدد اللغات ليس أربعة روبوتات مخيطة معاً. إنه محادثة واحدة يُسمح لها بتغيير اللغة.",
        faq: [
          {
            q: "هل يفهم أنسيليو الدارجة أم العربية الفصحى فقط؟",
            a: "الدارجة بالحرف العربي واللاتيني، إضافة إلى العربية الفصحى والفرنسية والإنجليزية. يجيب الوكيل بلغة آخر رسالة للعميل.",
          },
          {
            q: "ماذا يحدث عندما لا يكون الوكيل متأكداً؟",
            a: "يعرض التحويل إلى موظف بشري ويمرّر النص الكامل، حتى لا يكرر العميل طلبه.",
          },
          {
            q: "هل يتعامل الوكيل نفسه مع الهاتف وواتساب والبريد؟",
            a: "نعم. الصوت وواتساب والدردشة والبريد تشترك في قاعدة معرفة واحدة، فأي تصحيح ينطبق على كل القنوات.",
          },
        ],
        links: [
          { href: "/solutions/whatsapp-chatbot-darija", label: "وكيل واتساب بالدارجة" },
          { href: "/solutions/ai-phone-agent-morocco", label: "وكيل هاتفي على أرقام مغربية" },
          { href: "/solutions/voice-chat-maroc", label: "دردشة صوتية في المغرب" },
        ],
      },
    },
  },
  {
    slug: "whatsapp-or-phone-first-ai-channel",
    published: "2026-11-20",
    updated: "2026-11-28",
    copy: {
      en: {
        title: "WhatsApp or phone? Choosing your first AI channel",
        description:
          "A practical way to decide whether to start AI support on WhatsApp or the phone, and why both channels should share one agent.",
        h1: "WhatsApp or phone: where to start",
        intro:
          "Most Moroccan businesses already know they need faster answers. The harder question is which channel to automate first.",
        tags: ["Channels", "WhatsApp", "Voice"],
        sections: [
          {
            id: "start-with-your-inbox",
            h2: "Start where the messages already are",
            body: [
              "Before choosing a tool, count the last 200 conversations by channel. If most arrive on WhatsApp, that is the channel to fix first, even if the phone feels more impressive to demo.",
              "The first AI agent should reduce a queue you already have, not create a new one you have to learn to run.",
            ],
          },
          {
            id: "whatsapp-strengths",
            h2: "Where WhatsApp wins",
            body: [
              "WhatsApp is asynchronous: the customer writes, walks away, comes back. It supports photos, order numbers and location pins.",
              "That makes it the best first channel for order status, delivery questions, appointment requests and lead capture. Answers can be reviewed and improved without any telephony work.",
            ],
            items: [
              "Order and delivery questions",
              "Appointment booking and reminders",
              "Qualification before a human call",
              "Follow-ups after a purchase",
            ],
          },
          {
            id: "phone-strengths",
            h2: "Where the phone still wins",
            body: [
              "People call when the problem is urgent or emotional, when they are driving, or when they do not want to type in Arabic.",
              "A phone agent handles opening hours, directions, simple bookings and triage. It costs more per conversation and fails faster on a noisy line, so keep voice flows narrow and always offer a transfer.",
            ],
          },
          {
            id: "one-agent",
            h2: "One agent, not two bots",
            body: [
              "A customer who starts on WhatsApp and then calls should not be asked for their name again. Shared conversation history and a shared knowledge base keep the experience continuous.",
              "It also means a fix to one answer improves every channel at the same time.",
            ],
          },
          {
            id: "rollout",
            h2: "A four-week rollout",
            body: [
              "Week one: collect the top 30 questions and write the official answers. Week two: run the agent in draft mode on real conversations without sending. Week three: answer behind a human review queue. Week four: go live on one channel, measure escalation and keep a human available.",
              "Expanding to a second channel repeats that loop; it is not a new project.",
            ],
          },
        ],
        takeaway:
          "Pick the busiest channel you can measure, prove resolution there, then add the next one.",
        faq: [
          {
            q: "Should a small business start with WhatsApp or the phone?",
            a: "Start with the channel that already carries most of your conversations, usually WhatsApp for retail and order questions. Move the phone second, once resolution is proven.",
          },
          {
            q: "How long does a first rollout take?",
            a: "Around four weeks: collect the top questions, write the answers, run behind a human review queue, then go live on one channel.",
          },
          {
            q: "Can the same agent run on WhatsApp and the phone at once?",
            a: "Yes. Both use one knowledge base and one conversation history, so a customer who switches channel does not repeat themselves.",
          },
        ],
        links: [
          { href: "/solutions/whatsapp-chatbot-darija", label: "WhatsApp agent in Darija" },
          { href: "/solutions/ai-phone-agent-morocco", label: "AI phone agent on Moroccan numbers" },
          { href: "/solutions/voice-chat-maroc", label: "Voice chat in Morocco (Maroc)" },
        ],
      },
      fr: {
        title: "WhatsApp ou téléphone : quel premier canal IA ?",
        description:
          "Une méthode concrète pour choisir entre WhatsApp et le téléphone comme premier canal de support IA, et pourquoi les deux doivent partager un seul agent.",
        h1: "WhatsApp ou téléphone : par où commencer",
        intro:
          "La plupart des entreprises marocaines savent qu'elles doivent répondre plus vite. La vraie question est quel canal automatiser en premier.",
        tags: ["Canaux", "WhatsApp", "Voix"],
        sections: [
          {
            id: "start-with-your-inbox",
            h2: "Commencez là où arrivent les messages",
            body: [
              "Avant de choisir un outil, comptez vos 200 dernières conversations par canal. Si la majorité arrive sur WhatsApp, c'est ce canal qu'il faut traiter d'abord, même si le téléphone impressionne davantage en démonstration.",
              "Le premier agent IA doit réduire une file existante, pas en créer une nouvelle qu'il faudra apprendre à gérer.",
            ],
          },
          {
            id: "whatsapp-strengths",
            h2: "Là où WhatsApp gagne",
            body: [
              "WhatsApp est asynchrone : le client écrit, s'éloigne, revient. Il accepte les photos, les numéros de commande et les positions.",
              "C'est donc le meilleur premier canal pour le suivi de commande, les questions de livraison, les demandes de rendez-vous et la capture de prospects. Les réponses se corrigent sans aucun travail de téléphonie.",
            ],
            items: [
              "Commandes et livraisons",
              "Prise de rendez-vous et rappels",
              "Qualification avant un appel humain",
              "Suivi après achat",
            ],
          },
          {
            id: "phone-strengths",
            h2: "Là où le téléphone reste indispensable",
            body: [
              "Les clients appellent quand le problème est urgent ou émotionnel, en voiture, ou quand ils ne veulent pas écrire en arabe.",
              "Un agent vocal gère les horaires, l'itinéraire, les réservations simples et le tri. Il coûte plus cher par conversation et échoue plus vite sur une ligne bruyante : gardez des parcours courts et proposez toujours un transfert.",
            ],
          },
          {
            id: "one-agent",
            h2: "Un agent, pas deux bots",
            body: [
              "Un client qui commence sur WhatsApp puis appelle ne doit pas redonner son nom. Un historique et une base de connaissances partagés rendent l'expérience continue.",
              "Cela signifie aussi qu'une correction sur une réponse améliore tous les canaux à la fois.",
            ],
          },
          {
            id: "rollout",
            h2: "Un déploiement en quatre semaines",
            body: [
              "Semaine 1 : rassembler les 30 questions principales et rédiger les réponses officielles. Semaine 2 : faire tourner l'agent en mode brouillon sur de vraies conversations, sans envoyer. Semaine 3 : répondre derrière une file de relecture humaine. Semaine 4 : mise en production sur un canal, en mesurant les transferts et en gardant un humain disponible.",
              "Passer à un second canal répète cette boucle ; ce n'est pas un nouveau projet.",
            ],
          },
        ],
        takeaway:
          "Choisissez le canal le plus fréquent que vous pouvez mesurer, prouvez-y la résolution, puis ajoutez le suivant.",
        faq: [
          {
            q: "Une PME doit-elle commencer par WhatsApp ou par le téléphone ?",
            a: "Par le canal qui porte déjà la majorité de vos conversations, souvent WhatsApp pour le commerce et les questions de commande. Le téléphone vient ensuite, une fois la résolution prouvée.",
          },
          {
            q: "Combien de temps prend un premier déploiement ?",
            a: "Environ quatre semaines : recueillir les questions fréquentes, rédiger les réponses, passer en file de relecture humaine, puis lancer sur un seul canal.",
          },
          {
            q: "Le même agent peut-il tourner sur WhatsApp et sur le téléphone ?",
            a: "Oui. Les deux utilisent une seule base de connaissances et un seul historique, donc un client qui change de canal ne répète rien.",
          },
        ],
        links: [
          { href: "/solutions/whatsapp-chatbot-darija", label: "Agent WhatsApp en darija" },
          { href: "/solutions/ai-phone-agent-morocco", label: "Agent vocal sur numéros marocains" },
          { href: "/solutions/voice-chat-maroc", label: "Voice chat au Maroc" },
        ],
      },
      ar: {
        title: "واتساب أم الهاتف؟ اختيار أول قناة ذكاء اصطناعي",
        description:
          "طريقة عملية لاختيار واتساب أو الهاتف كأول قناة لدعم العملاء بالذكاء الاصطناعي، ولماذا يجب أن تشترك القناتان في وكيل واحد.",
        h1: "واتساب أم الهاتف: من أين تبدأ",
        intro:
          "تعرف معظم الشركات المغربية أنها تحتاج ردوداً أسرع. السؤال الأصعب هو أي قناة تُؤتمت أولاً.",
        tags: ["القنوات", "واتساب", "الصوت"],
        sections: [
          {
            id: "start-with-your-inbox",
            h2: "ابدأ من حيث تصل الرسائل",
            body: [
              "قبل اختيار أداة، أحصِ آخر 200 محادثة حسب القناة. إذا وصل معظمها عبر واتساب، فهذه هي القناة التي يجب إصلاحها أولاً، حتى لو كان الهاتف أكثر إثارة في العرض.",
              "على أول وكيل ذكاء اصطناعي أن يقلّص طابوراً قائماً، لا أن ينشئ طابوراً جديداً تحتاج إلى تعلّم تشغيله.",
            ],
          },
          {
            id: "whatsapp-strengths",
            h2: "أين يتفوق واتساب",
            body: [
              "واتساب غير متزامن: يكتب العميل ثم يبتعد ثم يعود. ويدعم الصور وأرقام الطلبات والمواقع.",
              "لذلك هو أفضل قناة أولى لحالة الطلب وأسئلة التوصيل وطلبات المواعيد وجمع العملاء المحتملين. ويمكن تحسين الردود دون أي عمل على الهاتف.",
            ],
            items: [
              "أسئلة الطلبات والتوصيل",
              "حجز المواعيد والتذكيرات",
              "التأهيل قبل مكالمة بشرية",
              "المتابعة بعد الشراء",
            ],
          },
          {
            id: "phone-strengths",
            h2: "أين يبقى الهاتف ضرورياً",
            body: [
              "يتصل الناس عندما تكون المشكلة عاجلة أو عاطفية، أو أثناء القيادة، أو عندما لا يريدون الكتابة بالعربية.",
              "يتولى الوكيل الصوتي ساعات العمل والاتجاهات والحجوزات البسيطة والفرز. لكنه أغلى لكل محادثة وأسرع في الفشل عند ضجيج الخط، لذا اجعل المسارات الصوتية ضيقة واعرض التحويل دائماً.",
            ],
          },
          {
            id: "one-agent",
            h2: "وكيل واحد لا روبوتان",
            body: [
              "العميل الذي يبدأ على واتساب ثم يتصل لا يجب أن يُسأل عن اسمه مرة أخرى. سجل المحادثة وقاعدة المعرفة المشتركة يجعلان التجربة متصلة.",
              "ويعني ذلك أيضاً أن تصحيح إجابة واحدة يحسّن كل القنوات في الوقت نفسه.",
            ],
          },
          {
            id: "rollout",
            h2: "إطلاق في أربعة أسابيع",
            body: [
              "الأسبوع الأول: جمع أهم 30 سؤالاً وكتابة الإجابات الرسمية. الثاني: تشغيل الوكيل في وضع المسودة على محادثات حقيقية دون إرسال. الثالث: الرد خلف طابور مراجعة بشري. الرابع: التشغيل الفعلي على قناة واحدة مع قياس التحويل وإبقاء موظف متاح.",
              "الانتقال إلى قناة ثانية يكرر هذه الحلقة؛ إنه ليس مشروعاً جديداً.",
            ],
          },
        ],
        takeaway:
          "اختر أكثر قناة تستطيع قياسها، وأثبت نسبة الحل فيها، ثم أضف القناة التالية.",
        faq: [
          {
            q: "هل تبدأ الشركة الصغيرة بواتساب أم بالهاتف؟",
            a: "بالقناة التي تحمل معظم محادثاتك أصلاً، وغالباً واتساب للتجارة وأسئلة الطلبات. ثم يأتي الهاتف بعد إثبات نسبة الحل.",
          },
          {
            q: "كم يستغرق أول إطلاق؟",
            a: "نحو أربعة أسابيع: جمع الأسئلة المتكررة، كتابة الإجابات، التشغيل خلف مراجعة بشرية، ثم الإطلاق على قناة واحدة.",
          },
          {
            q: "هل يمكن للوكيل نفسه أن يعمل على واتساب والهاتف معاً؟",
            a: "نعم. كلاهما يستخدم قاعدة معرفة واحدة وسجلاً واحداً للمحادثة، فالعميل الذي يغيّر القناة لا يكرر كلامه.",
          },
        ],
        links: [
          { href: "/solutions/whatsapp-chatbot-darija", label: "وكيل واتساب بالدارجة" },
          { href: "/solutions/ai-phone-agent-morocco", label: "وكيل هاتفي على أرقام مغربية" },
          { href: "/solutions/voice-chat-maroc", label: "دردشة صوتية في المغرب" },
        ],
      },
    },
  },
  {
    slug: "ai-customer-service-morocco-checklist",
    published: "2026-12-01",
    updated: "2026-12-03",
    copy: {
      en: {
        title: "AI customer service in Morocco: a practical checklist",
        description:
          "A no-jargon checklist for Moroccan SMEs preparing their first AI customer service agent: scope, knowledge, languages, handoff and metrics.",
        h1: "Before you buy an AI agent",
        intro:
          "The software is the easy part. Most failed AI support projects fail on preparation: unclear scope, missing answers and no plan for the human handoff.",
        tags: ["Guides", "SMB", "Operations"],
        sections: [
          {
            id: "define-scope",
            h2: "Pick the questions that repeat",
            body: [
              "List your last 100 conversations and group them. Ten to twenty intents usually cover most of the volume: hours, delivery, prices, bookings, returns, documents.",
              "An agent that handles ten intents perfectly is more useful than one that attempts everything and escalates half of it.",
            ],
          },
          {
            id: "write-the-answers",
            h2: "Write the answers down first",
            body: [
              "If two employees answer the same question differently, no model can be correct. Collect the official answer for each intent, including what not to promise.",
              "That document is the knowledge base, whether it lives in a spreadsheet or in the dashboard.",
            ],
          },
          {
            id: "decide-darija",
            h2: "Decide what happens in Darija",
            body: [
              "Darija is where customers relax and where most support actually happens. Test your agent with real Darija messages, not translated MSA, and decide in advance which topics go to a human.",
              "A short, correct answer in Darija beats a long, formal one.",
            ],
          },
          {
            id: "escalation",
            h2: "Design the handoff before launch",
            body: [
              "Define what the customer says, what the agent replies, who receives the conversation and what context travels with it. Escalation should work on the first request, not after three failed attempts.",
              "It should also trigger on low confidence, complaints and anything about money.",
            ],
          },
          {
            id: "understand-pricing",
            h2: "Understand what you are buying",
            body: [
              "Prices usually combine a platform subscription, a conversation or resolution quota, and telephony minutes if you use voice. Ask what happens when the quota runs out and whether unused volume rolls over.",
              "Compare the total monthly cost at your real volume, not the entry price.",
            ],
          },
          {
            id: "measure-resolution",
            h2: "Track resolution, not message count",
            body: [
              "Message count rewards chatty bots. Track containment, escalation rate, time to first answer and satisfaction per channel.",
              "Review ten escalations a week and turn each one into a knowledge or prompt fix.",
            ],
          },
        ],
        takeaway:
          "Prepare the answers, the languages and the handoff. The agent is the last step, not the first.",
        faq: [
          {
            q: "How many questions should an AI agent handle at launch?",
            a: "Ten to twenty intents usually cover most of the volume: hours, delivery, prices, bookings, returns and documents.",
          },
          {
            q: "What does an AI customer service agent cost in Morocco?",
            a: "Pricing usually combines a monthly subscription, a conversation quota and telephony minutes for voice. Compare the total at your real volume; current Anselio plans are on the pricing page.",
          },
          {
            q: "What must be ready before launch?",
            a: "Written official answers, a decision on which topics stay in Darija, a human handoff path, and the metrics you will review every week.",
          },
        ],
        links: [
          { href: "/solutions/ai-customer-service-morocco", label: "AI customer service in Morocco" },
          { href: "/pricing", label: "Plans and pricing" },
        ],
      },
      fr: {
        title: "Service client IA au Maroc : la checklist pratique",
        description:
          "Une checklist sans jargon pour les PME marocaines qui préparent leur premier agent IA : périmètre, connaissances, langues, transfert humain et indicateurs.",
        h1: "Avant d'acheter un agent IA",
        intro:
          "Le logiciel est la partie facile. La plupart des projets de support IA échouent sur la préparation : périmètre flou, réponses absentes et aucun plan pour le transfert humain.",
        tags: ["Guides", "PME", "Opérations"],
        sections: [
          {
            id: "define-scope",
            h2: "Choisissez les questions qui se répètent",
            body: [
              "Listez vos 100 dernières conversations et regroupez-les. Dix à vingt intentions couvrent généralement l'essentiel du volume : horaires, livraison, prix, réservations, retours, documents.",
              "Un agent qui traite dix intentions parfaitement est plus utile qu'un agent qui tente tout et transfère la moitié.",
            ],
          },
          {
            id: "write-the-answers",
            h2: "Écrivez d'abord les réponses",
            body: [
              "Si deux employés répondent différemment à la même question, aucun modèle ne peut avoir raison. Rassemblez la réponse officielle de chaque intention, y compris ce qu'il ne faut pas promettre.",
              "Ce document est la base de connaissances, qu'il vive dans un tableur ou dans le tableau de bord.",
            ],
          },
          {
            id: "decide-darija",
            h2: "Décidez ce qui se passe en darija",
            body: [
              "C'est en darija que les clients se détendent et que se joue la majorité du support. Testez votre agent avec de vrais messages en darija, pas avec de l'arabe standard traduit, et décidez à l'avance quels sujets passent à un humain.",
              "Une réponse courte et juste en darija vaut mieux qu'une longue réponse formelle.",
            ],
          },
          {
            id: "escalation",
            h2: "Concevez le transfert avant le lancement",
            body: [
              "Définissez ce que dit le client, ce que répond l'agent, qui reçoit la conversation et quel contexte l'accompagne. Le transfert doit fonctionner dès la première demande, pas après trois échecs.",
              "Il doit aussi se déclencher en cas de faible confiance, de réclamation et dès qu'il s'agit d'argent.",
            ],
          },
          {
            id: "understand-pricing",
            h2: "Comprenez ce que vous achetez",
            body: [
              "Un prix combine généralement un abonnement, un quota de conversations ou de résolutions, et des minutes de téléphonie si vous utilisez la voix. Demandez ce qui se passe quand le quota est atteint et si le volume non utilisé est reporté.",
              "Comparez le coût mensuel total à votre volume réel, pas le prix d'entrée.",
            ],
          },
          {
            id: "measure-resolution",
            h2: "Suivez la résolution, pas le nombre de messages",
            body: [
              "Le nombre de messages récompense les bots bavards. Suivez le taux de résolution, le taux de transfert, le délai de première réponse et la satisfaction par canal.",
              "Relisez dix transferts par semaine et transformez chacun en correction de connaissance ou de consigne.",
            ],
          },
        ],
        takeaway:
          "Préparez les réponses, les langues et le transfert. L'agent est la dernière étape, pas la première.",
        faq: [
          {
            q: "Combien de questions un agent IA doit-il traiter au lancement ?",
            a: "Dix à vingt intentions couvrent généralement l'essentiel du volume : horaires, livraison, prix, réservations, retours et documents.",
          },
          {
            q: "Combien coûte un agent IA de service client au Maroc ?",
            a: "Le prix combine en général un abonnement mensuel, un quota de conversations et des minutes téléphoniques pour la voix. Comparez le coût total à votre volume réel ; les tarifs Anselio actuels sont sur la page des tarifs.",
          },
          {
            q: "Que faut-il préparer avant le lancement ?",
            a: "Des réponses officielles écrites, une décision sur les sujets traités en darija, un chemin de transfert humain, et les indicateurs que vous suivrez chaque semaine.",
          },
        ],
        links: [
          { href: "/solutions/ai-customer-service-morocco", label: "Service client IA au Maroc" },
          { href: "/pricing", label: "Tarifs et formules" },
        ],
      },
      ar: {
        title: "خدمة العملاء بالذكاء الاصطناعي في المغرب: قائمة عملية",
        description:
          "قائمة عملية بلا تعقيد للشركات المغربية الصغيرة والمتوسطة التي تحضّر أول وكيل ذكاء اصطناعي لخدمة العملاء: النطاق، المعرفة، اللغات، التحويل والمؤشرات.",
        h1: "قبل أن تشتري وكيلاً ذكياً",
        intro:
          "البرنامج هو الجزء السهل. معظم مشاريع الدعم بالذكاء الاصطناعي تفشل في التحضير: نطاق غير واضح، إجابات ناقصة، وخطة غائبة للتحويل إلى موظف بشري.",
        tags: ["أدلة", "الشركات الصغيرة", "العمليات"],
        sections: [
          {
            id: "define-scope",
            h2: "اختر الأسئلة المتكررة",
            body: [
              "أحصِ آخر 100 محادثة وصنّفها. عادةً تغطي عشرة إلى عشرين نوعاً من الأسئلة معظم الحجم: ساعات العمل، التوصيل، الأسعار، الحجوزات، الإرجاع، المستندات.",
              "وكيل يتعامل مع عشرة أنواع بإتقان أنفع من وكيل يحاول كل شيء ويحوّل نصفها.",
            ],
          },
          {
            id: "write-the-answers",
            h2: "اكتب الإجابات أولاً",
            body: [
              "إذا أجاب موظفان بشكل مختلف عن السؤال نفسه، فلا يمكن لأي نموذج أن يكون صحيحاً. اجمع الإجابة الرسمية لكل نوع، بما في ذلك ما لا يجب الوعد به.",
              "هذا المستند هو قاعدة المعرفة، سواء كان في جدول أو في لوحة التحكم.",
            ],
          },
          {
            id: "decide-darija",
            h2: "قرّر ما يحدث بالدارجة",
            body: [
              "بالدارجة يرتاح العميل وتحدث معظم عمليات الدعم فعلياً. اختبر وكيلك برسائل دارجة حقيقية لا بفصحى مترجمة، وحدّد مسبقاً الموضوعات التي تُحوّل إلى موظف بشري.",
              "إجابة قصيرة وصحيحة بالدارجة أفضل من إجابة طويلة ورسمية.",
            ],
          },
          {
            id: "escalation",
            h2: "صمّم التحويل قبل الإطلاق",
            body: [
              "حدّد ما يقوله العميل، وما يرد به الوكيل، ومن يستقبل المحادثة، وما السياق الذي ينتقل معها. يجب أن يعمل التحويل من الطلب الأول لا بعد ثلاث محاولات فاشلة.",
              "ويجب أن يُفعّل أيضاً عند انخفاض الثقة أو الشكوى أو أي موضوع يتعلق بالمال.",
            ],
          },
          {
            id: "understand-pricing",
            h2: "افهم ما تشتريه",
            body: [
              "يجمع السعر عادةً بين اشتراك في المنصة وحصة من المحادثات أو الحلول ودقائق هاتفية عند استخدام الصوت. اسأل عما يحدث عند نفاد الحصة وهل يُرحّل الحجم غير المستخدم.",
              "قارن التكلفة الشهرية الكاملة بحجمك الحقيقي لا بسعر البداية.",
            ],
          },
          {
            id: "measure-resolution",
            h2: "قِس نسبة الحل لا عدد الرسائل",
            body: [
              "عدد الرسائل يكافئ الروبوتات الكثيرة الكلام. تتبّع نسبة الحل ونسبة التحويل وزمن أول رد والرضا لكل قناة.",
              "راجع عشر حالات تحويل أسبوعياً وحوّل كل واحدة إلى تصحيح في المعرفة أو التوجيه.",
            ],
          },
        ],
        takeaway:
          "جهّز الإجابات واللغات والتحويل. الوكيل هو الخطوة الأخيرة لا الأولى.",
        faq: [
          {
            q: "كم سؤالاً يجب أن يتعامل معه الوكيل عند الإطلاق؟",
            a: "من عشرة إلى عشرين نية تغطي عادة معظم الحجم: ساعات العمل، التوصيل، الأسعار، الحجوزات، الإرجاع والمستندات.",
          },
          {
            q: "كم تكلفة وكيل خدمة عملاء بالذكاء الاصطناعي في المغرب؟",
            a: "السعر يجمع عادة اشتراكاً شهرياً وحصة محادثات ودقائق هاتفية للصوت. قارن التكلفة الإجمالية بحجمك الفعلي؛ أما خطط أنسيليو الحالية فهي في صفحة الأسعار.",
          },
          {
            q: "ما الذي يجب تجهيزه قبل الإطلاق؟",
            a: "إجابات رسمية مكتوبة، وقرار بشأن المواضيع التي تُعالج بالدارجة، ومسار تحويل إلى موظف بشري، والمؤشرات التي ستراجعها أسبوعياً.",
          },
        ],
        links: [
          { href: "/solutions/ai-customer-service-morocco", label: "خدمة العملاء بالذكاء الاصطناعي في المغرب" },
          { href: "/pricing", label: "الأسعار والخطط" },
        ],
      },
    },
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Rough read time, computed from the copy so it cannot drift. */
export function readingMinutes(copy: BlogPostCopy): number {
  const text = [
    copy.intro,
    ...copy.sections.flatMap((section) => [section.h2, ...section.body, ...(section.items ?? [])]),
    copy.takeaway,
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 220));
}

const INTL_LOCALE: Record<"fr" | "en" | "ar", string> = {
  fr: "fr-FR",
  en: "en-GB",
  ar: "ar-MA",
};

export function formatBlogDate(iso: string, locale: string): string {
  const tag = (locale === "fr" || locale === "ar" ? locale : "en") as "fr" | "en" | "ar";
  return new Intl.DateTimeFormat(INTL_LOCALE[tag], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}
