import type { AlertLanguage } from "@/lib/alerts/config";

type HandoffCopy = {
  handoffTitle: string;
  reasonLabel: string;
  replyHere: string;
  openChat: string;
  emailIntro: string;
  emailChannel: string;
  emailGuest: string;
  emailReason: string;
  emailLastMessages: string;
  emailWhatsapp: string;
  emailDashboard: string;
  emailFooter: string;
  bookingTitle: (reference: string) => string;
  bookingGuest: string;
  bookingGuests: string;
  bookingRoom: string;
  bookingNote: string;
  bookingRequestNote: string;
  bookingEmailIntro: (reference: string) => string;
  bookingEmailPhone: string;
  bookingEmailCheckIn: string;
  bookingEmailCheckOut: string;
  bookingEmailNotes: string;
  bookingEmailFooter: string;
  night: (count: number) => string;
  adult: (count: number) => string;
  child: (count: number) => string;
};

const EN: HandoffCopy = {
  handoffTitle: "🔔 A client needs human touch",
  reasonLabel: "Reason",
  replyHere: "Reply here",
  openChat: "Open the chat",
  emailIntro: "A client needs human touch.",
  emailChannel: "Channel",
  emailGuest: "Guest",
  emailReason: "Reason",
  emailLastMessages: "Last messages",
  emailWhatsapp: "WhatsApp chat",
  emailDashboard: "Dashboard",
  emailFooter:
    "Reply to the guest on the same channel they used. The AI is paused on this conversation until it is resolved.",
  bookingTitle: (reference) => `🏨 New stay request — ${reference}`,
  bookingGuest: "Guest",
  bookingGuests: "Guests",
  bookingRoom: "Room",
  bookingNote: "Notes",
  bookingRequestNote: "This is a request, not a confirmed booking.",
  bookingEmailIntro: (reference) => `New stay request ${reference}`,
  bookingEmailPhone: "Phone",
  bookingEmailCheckIn: "Check-in",
  bookingEmailCheckOut: "Check-out",
  bookingEmailNotes: "Notes",
  bookingEmailFooter:
    "Confirm the stay with the guest once the room is assigned. The guest has been told this is a request, not a confirmed booking.",
  night: (count) => `${count} night${count === 1 ? "" : "s"}`,
  adult: (count) => `${count} adult${count === 1 ? "" : "s"}`,
  child: (count) => `${count} child${count === 1 ? "" : "ren"}`,
};

const FR: HandoffCopy = {
  handoffTitle: "🔔 Un client a besoin d’un humain",
  reasonLabel: "Motif",
  replyHere: "Répondre ici",
  openChat: "Ouvrir la conversation",
  emailIntro: "Un client a besoin d’un humain.",
  emailChannel: "Canal",
  emailGuest: "Client",
  emailReason: "Motif",
  emailLastMessages: "Derniers messages",
  emailWhatsapp: "Conversation WhatsApp",
  emailDashboard: "Tableau de bord",
  emailFooter:
    "Répondez au client sur le canal qu’il a utilisé. L’IA est en pause sur cette conversation jusqu’à sa résolution.",
  bookingTitle: (reference) => `🏨 Nouvelle demande de séjour — ${reference}`,
  bookingGuest: "Client",
  bookingGuests: "Personnes",
  bookingRoom: "Chambre",
  bookingNote: "Remarques",
  bookingRequestNote: "Il s’agit d’une demande, pas d’une réservation confirmée.",
  bookingEmailIntro: (reference) => `Nouvelle demande de séjour ${reference}`,
  bookingEmailPhone: "Téléphone",
  bookingEmailCheckIn: "Arrivée",
  bookingEmailCheckOut: "Départ",
  bookingEmailNotes: "Remarques",
  bookingEmailFooter:
    "Confirmez le séjour avec le client une fois la chambre attribuée. Le client a été informé qu’il s’agit d’une demande, pas d’une réservation confirmée.",
  night: (count) => `${count} nuit${count === 1 ? "" : "s"}`,
  adult: (count) => `${count} adulte${count === 1 ? "" : "s"}`,
  child: (count) => `${count} enfant${count === 1 ? "" : "s"}`,
};

const AR: HandoffCopy = {
  handoffTitle: "🔔 عميل يحتاج إلى تدخل بشري",
  reasonLabel: "السبب",
  replyHere: "الرد هنا",
  openChat: "فتح المحادثة",
  emailIntro: "عميل يحتاج إلى تدخل بشري.",
  emailChannel: "القناة",
  emailGuest: "الضيف",
  emailReason: "السبب",
  emailLastMessages: "آخر الرسائل",
  emailWhatsapp: "محادثة واتساب",
  emailDashboard: "لوحة التحكم",
  emailFooter:
    "ردّ على الضيف عبر نفس القناة التي استخدمها. الذكاء الاصطناعي متوقف في هذه المحادثة حتى يتم حلها.",
  bookingTitle: (reference) => `🏨 طلب إقامة جديد — ${reference}`,
  bookingGuest: "الضيف",
  bookingGuests: "الضيوف",
  bookingRoom: "الغرفة",
  bookingNote: "ملاحظات",
  bookingRequestNote: "هذا طلب وليس حجزًا مؤكدًا.",
  bookingEmailIntro: (reference) => `طلب إقامة جديد ${reference}`,
  bookingEmailPhone: "الهاتف",
  bookingEmailCheckIn: "الوصول",
  bookingEmailCheckOut: "المغادرة",
  bookingEmailNotes: "ملاحظات",
  bookingEmailFooter:
    "أكّد الإقامة مع الضيف بعد تخصيص الغرفة. أُبلغ الضيف بأن هذا طلب وليس حجزًا مؤكدًا.",
  night: (count) => `${count} ليلة`,
  adult: (count) => `${count} بالغ`,
  child: (count) => `${count} طفل`,
};

const COPY: Record<AlertLanguage, HandoffCopy> = { en: EN, fr: FR, ar: AR };

export function alertCopy(language: AlertLanguage): HandoffCopy {
  return COPY[language] ?? FR;
}

export const REASON_LABELS: Record<AlertLanguage, Record<string, string>> = {
  en: {
    user_requested: "asked for a person",
    negative_sentiment: "frustrated / negative sentiment",
    ai_failure: "the AI could not answer",
    unsupported_request: "request outside its scope",
    waiting_for_human: "waiting for the team",
  },
  fr: {
    user_requested: "a demandé un humain",
    negative_sentiment: "mécontent / ton négatif",
    ai_failure: "l’IA n’a pas pu répondre",
    unsupported_request: "demande hors périmètre",
    waiting_for_human: "en attente de l’équipe",
  },
  ar: {
    user_requested: "طلب التحدث إلى موظف",
    negative_sentiment: "انزعاج / نبرة سلبية",
    ai_failure: "تعذّر على الذكاء الاصطناعي الإجابة",
    unsupported_request: "طلب خارج النطاق",
    waiting_for_human: "بانتظار الفريق",
  },
};
