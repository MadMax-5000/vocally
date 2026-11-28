# Repull — Airbnb & Booking.com guest messaging

Repull is the OTA messaging layer behind the **Airbnb** and **Booking.com** deployment cards. It is a
provider-agnostic intermediary: Anselio talks to one Repull API, and Repull handles each platform's
OAuth, Booking.com connectivity claim, message sync and delivery. There is no Hostaway dependency.

## What the guest sees

Replies are delivered **inside the native Airbnb or Booking.com conversation** the guest already
uses. The guest does not download an app, receive an email, or see an Anselio-branded message. The
Anselio dashboard is only the agent-side inbox/copilot.

Technically: a verified `reservation.message.received` webhook is re-fetched from Repull (to avoid
acting on stale payloads), routed to an Anselio `Session` with channel `AIRBNB` or `BOOKING_COM`,
answered through the normal `processMessage` pipeline, then posted back with
`POST /v1/conversations/{id}/messages`. Airbnb sends use the `account: "airbnb:<externalAccountId>"`
parameter so Repull picks the right host token in our shared workspace. Every send carries an
`Idempotency-Key`, so a Repull retry never produces a second message.

## Plans

`OTA_MESSAGING_ENABLED` is `true` for **STARTER, PRO and ENTERPRISE**. There is no plan gate on
either deployment card. (Marketing's "PRO+" maps to `ENTERPRISE` in code.)

## 1. Environment

```env
REPULL_API_KEY=sk_live_...        # one workspace key for all customers
NEXT_PUBLIC_APP_URL=https://anselio.com
TOKEN_ENCRYPTION_KEY=...          # already required; encrypts the webhook secret
# REPULL_WEBHOOK_SECRET=           # optional override, mainly for local dev
```

`REPULL_API_KEY` is a live secret. Keep it in `.env.local` / your host's environment settings and never
commit it. All calls go to `https://api.repull.dev` with `Authorization: Bearer <key>`.

The webhook URL is derived from `NEXT_PUBLIC_APP_URL`:
`<origin>/api/webhooks/repull`. **Deploy the code before onboarding a real host**, otherwise the
endpoint will not exist when Repull starts delivering.

## 2. Webhook registration

The first click on **Connect Airbnb** or **Connect Booking.com** calls `ensureRepullWebhook()`, which:

1. lists existing webhooks via `GET /v1/webhooks`;
2. creates `POST /v1/webhooks` for our URL, or rotates the secret on an existing subscription
   (Repull masks the secret after creation, so rotation is the only way to read it again);
3. stores the returned secret encrypted in the singleton `RepullWebhookConfig` row
   (`secretEnc`, AES-256-GCM via `lib/crypto/token-encryption`).

If `REPULL_WEBHOOK_SECRET` is set, it takes precedence and no registration/rotation happens. Use
this only for local tunnels or manual recovery.

Subscribed events:

| Event | Effect |
|---|---|
| `reservation.message.received` | AI reply in the native thread (or escalation) |
| `connect.session.completed` | Links the connected account to the originating org/agent |
| `connect.session.abandoned` | Marks the correlation row cancelled |
| `account.created` | Logged/no-op (connection reconciliation uses the session above) |
| `account.disconnected` | Marks the local account `disconnected`, stops routing |
| `conversation.message.status_changed` | Logged/no-op |

Delivery verification (`lib/repull/signature.ts`):

- header `X-Repull-Signature: t=<unix>,v1=<hex>`;
- HMAC-SHA256 over `<timestamp>.<raw-body>` (raw bytes, before JSON parsing);
- timestamps older than 5 minutes are rejected (replay protection);
- signature comparison is constant-time; multiple `v1=` values are accepted for rotation.

`app/api/webhooks/repull/route.ts` dedupes on `eventId`, acknowledges within Repull's 10s window,
and returns `500` (or `429` with `Retry-After`) on transient failures after removing the dedupe row
so Repull's retries can be processed. Repull retries 7 times over 24 hours.

## 3. Hosted connect flow

Dashboard → Agent → Deploy → **Airbnb** / **Booking.com** → **Connect …**:

1. `startRepullConnect` creates a random `state` (32 bytes, base64url), stores a
   `RepullConnectSession` row (`orgId`, `agentId`, scope, state), and calls
   `POST /v1/connect` with:
   - `allowedProviders`: `["airbnb"]` or `["booking", "booking-extranet-login"]`
   - `state`: our correlation token
   - `redirectUrl`: `<origin>/api/repull/connect/callback`
   - `accessType: "messaging"` (Airbnb messaging scope; no rate/calendar writes)
   - `mapping: "hosted"`, `locale`: current UI locale
2. The browser full-page redirects to `session.url` (`https://connect.repull.dev/<sessionId>`).
   Repull handles Airbnb OAuth or Booking.com Connectivity-Provider claim / Extranet login and
   the Booking.com room-mapping step. Anselio never sees the host's password.
3. On completion Repull sends `connect.session.completed` and redirects back with
   `?status=connected&provider=...&externalAccountId=...&connectionId=...&state=...`.
4. Both paths call `completeRepullConnectSession`: the state row is looked up, Repull's
   `GET /v1/connect/{provider}` is re-fetched to fill in account/status/action metadata, and
   `reconcileRepullAccount` upserts `RepullAccount`, enables the matching `AgentChannel` and
   creates `RepullAgentSettings`. Safe to run twice.
5. The callback redirects to the deploy page with `?repull=connected|cancelled|expired|error`.

Because Anselio runs one Repull workspace, an `(provider, externalAccountId)` pair can belong to
only one Anselio agent. A second attempt returns a clear `account_conflict` error instead of
silently stealing the routing.

### Booking.com specifics

`booking` is the Connectivity Provider route; `booking-extranet-login` is for properties that log
in through the Booking.com Extranet. Both normalize to stored provider `booking` / `booking_extranet`
and both map to channel `BOOKING_COM`. Repull may require a room-mapping step (`mapping: "hosted"`);
if an account needs attention, the dashboard shows `actionMessage` and a `fixUrl`.

### Disconnecting

**Disconnect** calls `DELETE /v1/connect/{provider}?accountId=<externalAccountId>` and deletes the
local `RepullAccount`. If no accounts remain for that provider, the corresponding agent channel is
switched off. Repull deactivates the listings rather than deleting historical data.

## 4. Inbound message lifecycle

1. `reservation.message.received` → HMAC verified → `eventId` deduped.
2. `getRepullConversation` re-fetches the thread (404 → ignore).
3. Account resolved from `event.account.externalAccountId`, falling back to the conversation's
   account. Provider/channel normalized (`booking-extranet-login` → `booking_extranet` →
   `BOOKING_COM`).
4. Ignore unless the agent is `ACTIVE` and its `AIRBNB`/`BOOKING_COM` channel is enabled.
5. Latest messages re-fetched; the inbound message is matched by `messageId` /
   `externalMessageId`. Dedupe row `repull:<externalMessageId|messageId>` prevents double replies.
6. A session and `RepullConversation` mapping are created/reused; the guest message is stored as a
   `Message(role: USER)`. Terminal sessions get a fresh one; `HUMAN`/`ESCALATED`/`CLAIMED` sessions
   are left for the human.
7. `autoReplyEnabled` off → save only, no reply. A per-account send-rate guard (30/min) protects
   the workspace quota and returns `429` for Repull to retry.
8. Property + reservation details are fetched (and cached in `propertyContext`) and appended to
   the prompt via `buildRepullAiContext`. Door codes / Wi-Fi passwords are never injected.
9. `processMessage` runs the standard Anselio pipeline; the reply is posted through Repull with an
   idempotency key and stored as `Message(role: BOT)`.

Airbnb strips links, phone numbers and email addresses from messages, so the injected prompt tells
the model not to include them. If the model escalates, the guest gets the standard escalation
message in the native thread and the property team is notified by email (when
`escalationEmail` is configured) plus the normal Anselio ticket flow.

## 5. Data model

| Model | Purpose |
|---|---|
| `RepullAccount` | One connected Airbnb host / Booking property → agent |
| `RepullConversation` | Repull thread → Anselio session, cached context, timestamps |
| `RepullMessageDedupe` | Guarantees one AI reply per guest message |
| `RepullEventDedupe` | Guarantees one processing pass per webhook `eventId` |
| `RepullConnectSession` | Hosted-connect correlation (`state`) and completion status |
| `RepullAgentSettings` | `autoReplyEnabled`, `escalationEmail` |
| `RepullWebhookConfig` | Singleton webhook id + encrypted signing secret |

Every query is scoped to the org from Clerk (`getOrgPrismaId()` in actions, `account.orgId` in the
webhook path). `HOSTAWAY` enum values remain in Postgres only for compatibility and have no code
references.

## 6. Local verification

```bash
npx prisma validate && npx prisma generate
npx tsc --noEmit
npx vitest run
npm run lint
```

Useful live checks (with `REPULL_API_KEY` loaded):

```bash
curl -s https://api.repull.dev/v1/connect -H "Authorization: Bearer $REPULL_API_KEY"
curl -s https://api.repull.dev/v1/webhooks -H "Authorization: Bearer $REPULL_API_KEY"
```

To test webhook signing locally, set `REPULL_WEBHOOK_SECRET` to a test secret, expose the app with a
tunnel, and use Repull's `POST /v1/webhooks/{id}/test/{event_type}` (or replay a delivery). Never
forward live guest data to a local tunnel.

## 7. Troubleshooting

| Symptom | Check |
|---|---|
| "Webhook not configured" (503) | `REPULL_WEBHOOK_SECRET` or encrypted `RepullWebhookConfig.secretEnc`; click Connect once to trigger registration. |
| `Unauthorized` (401) | `NEXT_PUBLIC_APP_URL` behind a proxy/CDN; signature must be computed on the raw body. |
| Webhook never arrives | Webhook registered before deploy; `GET /v1/webhooks` subscription URL must be HTTPS and reachable. Check `lastError` on `RepullWebhookConfig`. |
| Host returns but no account appears | Callback logs `repull_connect_callback_failed`; check `state` row and `connect.session.completed`. "Check status" re-pulls metadata. |
| Guest message ignored | Agent inactive, channel toggle off, auto-replies off, unknown account, or human takeover. |
| Duplicate reply | Should be impossible; check `RepullMessageDedupe` and the `Idempotency-Key` in Repull's delivery log. |
| Repull rewrites the message | `contentRewritten` in the send response; usually a platform policy (links/phone numbers). |

Security notes: all traffic is HTTPS; secrets live only in env/encrypted columns; PII is not sent to
GA; OTA credentials never reach Anselio. Guest messages stay in Anselio sessions scoped to the
customer's org, and customers can always escalate to a human.
