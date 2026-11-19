# WhatsApp Setup Guide

## Overview

Anselio connects customer WhatsApp Business numbers through **Zernio**, not Twilio. Customers
authorize their WhatsApp account from the dashboard; Zernio owns the Meta app, the WABA, the
sender registration and the webhook, and posts events to this app.

- No Twilio account, subaccount or sender registration is involved.
- The connection is stored as a `ZernioChannel` row (`channelType: WHATSAPP`, `accountId`).
- Inbound events arrive on `POST /api/webhooks/zernio` and are handled by `lib/zernio/inbound.ts`.

---

## For customers (dashboard)

1. Open **Dashboard → Agents → [agent] → Deploy → WhatsApp**
2. Enable the WhatsApp toggle
3. On **Connect**, click **Connect WhatsApp** and complete the Zernio/Meta authorization popup
4. Wait until the connection shows as online
5. On **Test**, send a message from your phone to confirm auto-replies
6. On **Settings**, customize welcome message, away message, business hours, and profile text

---

## For Anselio operators (one-time platform setup)

### 1. Environment variables

```bash
# Zernio API key (also used for WhatsApp Flows)
ZERNIO_API_KEY=

# Optional: Flow id for the interactive booking picker (see below)
ZERNIO_WHATSAPP_BOOKING_FLOW_ID=

# Public app URL (webhook + OAuth callbacks)
NEXT_PUBLIC_APP_URL=https://anselio.com
```

The Zernio app's webhook must point at `${NEXT_PUBLIC_APP_URL}/api/webhooks/zernio` and be
subscribed to `message.received`.

### 2. Database

```bash
npx prisma db push
npx prisma generate
```

`ZernioChannel` is the source of truth for a connected WhatsApp account. The legacy
`WhatsappPhoneNumber` table is no longer read by the app; its columns are kept only so existing
rows are not dropped.

---

## Architecture

### Multi-tenancy

- One `ZernioChannel` row per connected account, scoped by `orgId` and `agentId`
- `accountId` is unique; inbound events are resolved to org + agent through that row
- A connection only receives traffic when the agent's `WHATSAPP` channel is enabled

### Message flow

```
Customer WhatsApp → Zernio → POST /api/webhooks/zernio (message.received)
  → resolve ZernioChannel by account id
  → find/create Session (channel=WHATSAPP, customerId=conversation id)
  → processMessage() (RAG + LLM + UI blocks)
  → sendZernioMessage() in the same conversation
```

### Idempotency

Inbound text is deduplicated per session by an identical message within 60 seconds; Flow
submissions are deduplicated by the booking confirmation recorded in the session.

---

## Local development

Zernio posts to a public URL, so expose the dev server:

```bash
ngrok http 3000
# Set NEXT_PUBLIC_APP_URL to the ngrok HTTPS URL
# Point the Zernio webhook at https://<ngrok-host>/api/webhooks/zernio
```

Without a public URL you can still exercise the AI pipeline through web chat and the widget.

---

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| Connect shows "platform not configured" | `ZERNIO_API_KEY` missing |
| No AI reply | Agent not Public/Active, WhatsApp channel disabled, or no `ZernioChannel` for the account |
| `zernio_send_failed` in logs | Zernio rejected the send (24h window closed, account disconnected) |
| Booking Flow never appears | `ZERNIO_WHATSAPP_BOOKING_FLOW_ID` unset or Flow not published; the reply falls back to a text list |
| Duplicate replies | Webhook redelivery — text is deduped per session, so report if it persists |

---

## API routes (internal)

| Route | Purpose |
|---|---|
| `POST /api/webhooks/zernio` | Inbound WhatsApp / Instagram / Messenger events |
| `POST /api/chat/ui-block` | Web-chat UI block submissions (booking picker) |

---

## WhatsApp Flows (interactive UI blocks)

The booking time-slot picker has a native WhatsApp counterpart built with [WhatsApp Flows](https://developers.facebook.com/docs/whatsapp/flows) and sent through **Zernio** (`lib/zernio/inbound.ts`).

### 1. Publish the Flow once per WhatsApp account

Flow JSON: `lib/zernio/whatsapp/booking-flow.json` (screen id `BOOKING`). Create, upload and publish it with the Zernio Flows API:

```bash
# 1. Create a DRAFT flow on the connected WhatsApp account
curl -X POST https://zernio.com/api/v1/whatsapp/flows \
  -H "Authorization: Bearer $ZERNIO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"accountId":"<ACCOUNT_ID>","name":"booking_time_picker","categories":["APPOINTMENT_BOOKING"]}'
# → record flow.id

# 2. Upload the Flow JSON. Fix anything listed in validation_errors.
jq -n --slurpfile flow lib/zernio/whatsapp/booking-flow.json \
  --arg accountId "<ACCOUNT_ID>" \
  '{ accountId: $accountId, flow_json: $flow[0] }' \
  | curl -X PUT "https://zernio.com/api/v1/whatsapp/flows/<FLOW_ID>/json" \
      -H "Authorization: Bearer $ZERNIO_API_KEY" \
      -H "Content-Type: application/json" --data @-

# 3. Publish (irreversible — clone into a new version to change it)
curl -X POST "https://zernio.com/api/v1/whatsapp/flows/<FLOW_ID>/publish" \
  -H "Authorization: Bearer $ZERNIO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"accountId":"<ACCOUNT_ID>"}'
```

### 2. Point the app at it

```bash
ZERNIO_WHATSAPP_BOOKING_FLOW_ID=<FLOW_ID>
```

### How it behaves

- When the AI calls `show_booking_picker`, the reply goes out as an `interactive` message of type `flow` inside the open conversation (`POST /v1/inbox/conversations/{id}/messages`), carrying the picker block id as `flow_token`.
- The submission arrives on `message.received` as an `nfm_reply`: Zernio exposes it in `metadata.flowResponseData` / `metadata.flowResponseJson`, which `parseZernioFlowSubmission` reads.
- Submissions are booked through the same validated path as web chat (`lib/booking/slot-booking.ts`), so closed, past, or taken slots return a retry message instead of an appointment.
- If `ZERNIO_WHATSAPP_BOOKING_FLOW_ID` is unset or the Flow send fails, the reply degrades to a text list of open times.
- The Flow JSON ships a static 09:00–17:30 list; server-side validation rejects anything outside the agent's real working hours or already booked.
