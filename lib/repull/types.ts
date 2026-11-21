export const REPULL_API_BASE = "https://api.repull.dev";

/** Providers we expose through the hosted Connect picker. */
export const REPULL_AIRBNB_PROVIDERS = ["airbnb"] as const;
export const REPULL_BOOKING_PROVIDERS = ["booking", "booking-extranet-login"] as const;
export const REPULL_OTA_PROVIDERS = [
  ...REPULL_AIRBNB_PROVIDERS,
  ...REPULL_BOOKING_PROVIDERS,
] as const;

/** Normalized provider stored in the database (webhook + connect payloads use underscores). */
export type RepullProvider = "airbnb" | "booking" | "booking_extranet";

export type RepullPagination = {
  nextCursor: string | null;
  hasMore: boolean;
  total?: number;
};

export type RepullConnectSessionResponse = {
  sessionId: string;
  url: string;
  expiresAt: string;
  state?: string | null;
};

export type RepullConnectionAction = {
  required: boolean;
  reason: string;
  message: string;
};

export type RepullConnectionAccount = {
  externalAccountId: string | null;
  connectionId: string | null;
  name?: string | null;
  pictureUrl?: string | null;
  status?: string | null;
  connected?: boolean;
  accessType?: string | null;
  action?: RepullConnectionAction | null;
  fixUrl?: string | null;
};

export type RepullConnectionHost = {
  id?: string | null;
  name?: string | null;
  email?: string | null;
  pictureUrl?: string | null;
};

export type RepullConnectionStatus = {
  connected: boolean;
  provider: string;
  id?: string;
  connectionId?: string;
  status?: string;
  externalAccountId?: string | null;
  accessType?: string | null;
  host?: RepullConnectionHost | null;
  accounts?: RepullConnectionAccount[];
  action?: RepullConnectionAction | null;
  fixUrl?: string | null;
};

export type RepullConnectionListResponse = {
  data: RepullConnectionStatus[];
  pagination: RepullPagination;
};

export type RepullRecordAccount = {
  provider: string | null;
  externalAccountId: string | null;
  connectionId: string | null;
  hotelId?: string | null;
};

export type RepullConversation = {
  id: string;
  platform: string | null;
  externalThreadId: string | null;
  guestId: string | null;
  listingId: string | null;
  reservationId: string | null;
  lastMessageAt: string | null;
  status?: string | null;
  account: RepullRecordAccount | null;
  guest?: {
    id?: string;
    displayName?: string | null;
    name?: string | null;
  } | null;
  host?: {
    id?: string;
    name?: string | null;
    email?: string | null;
  } | null;
};

export type RepullMessage = {
  id: string;
  externalMessageId: string | null;
  direction: "inbound" | "outbound";
  status?: string | null;
  senderType?: string | null;
  senderName?: string | null;
  body: string;
  sentAt: string;
  attachments?: unknown[];
};

export type RepullMessageListResponse = {
  data: RepullMessage[];
  pagination: RepullPagination;
};

export type RepullSendMessageResponse = {
  id: string | null;
  conversationId: number;
  externalMessageId: string | null;
  channel: string | null;
  status: string;
  direction: "outbound";
  contentRewritten?: boolean;
  submittedContent?: string | null;
  deliveredContent?: string | null;
  statusReason?: string | null;
};

export type RepullProperty = {
  id: string;
  name?: string | null;
  publicName?: string | null;
  address?: string | null;
  addressDetails?: string | null;
  city?: string | null;
  status?: string | null;
  currency?: string | null;
};

export type RepullReservation = {
  id: string;
  listingId?: string | null;
  listingName?: string | null;
  checkIn?: string | null;
  checkOut?: string | null;
  checkInTime?: string | null;
  checkOutTime?: string | null;
  guestNotes?: string | null;
  status?: string | null;
  statusDetail?: string | null;
  confirmationCode?: string | null;
  platform?: string | null;
  guestName?: string | null;
  primaryGuest?: {
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
    phone?: string | null;
  } | null;
};

export type RepullWebhookEventAccount = {
  id?: number | null;
  provider?: string | null;
  externalAccountId?: string | null;
};

export type RepullWebhookEvent = {
  event: string;
  eventId: string;
  apiVersion?: string;
  timestamp: string;
  account?: RepullWebhookEventAccount | null;
  data: Record<string, unknown>;
};

export type RepullReservationMessageReceivedData = {
  hotelId?: string | null;
  reservationId?: number | null;
  threadId: string;
  externalThreadId?: string | null;
  listingId?: number | null;
  channel: string;
  messageId: string;
  externalMessageId?: string | null;
  confirmationCode?: string | null;
  from?: { type?: string | null; name?: string | null } | null;
  body: string;
  sentAt: string;
  direction: "inbound";
  senderType?: string | null;
  senderName?: string | null;
  translatedBody?: string | null;
  attachments?: unknown[];
};

export type RepullConnectSessionCompletedData = {
  sessionId: string;
  state?: string | null;
  provider?: string | null;
  externalAccountId?: string | null;
  connectionId?: number | null;
  purpose?: "connect" | "migrate";
  completedAt?: string | null;
};

export type RepullAccountDisconnectedData = {
  workspaceId?: string;
  accountId?: string | null;
  connectionId?: string | null;
  provider?: string | null;
  disconnectedAt?: string | null;
  reason?: string | null;
};

export type RepullWebhookSubscription = {
  id: string;
  url: string;
  events: string[];
  status: string;
  secret?: string | null;
};
