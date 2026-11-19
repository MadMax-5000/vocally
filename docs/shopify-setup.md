# Shopify integration

Anselio answers shoppers on a Shopify storefront. Each connected store is bound
to exactly one Anselio agent, and every reply comes from the same AI pipeline as
the other channels: sessions, knowledge retrieval, tools, escalation, lead
capture, analytics and the inbox all work unchanged.

The storefront surface is **Anselio's own chat widget**, delivered by a Shopify
**theme app extension**. Shopify Inbox has no public API for third-party apps, so
the agent does not answer inside the native Inbox chat — it answers in the
Anselio widget that replaces it on the storefront.

## What it does

1. A merchant installs the Anselio Shopify app from the dashboard
   (**Deploy → Shopify**), approving the requested scopes.
2. Anselio exchanges the authorization code for an **expiring offline** Admin API
   access token (plus refresh token) and stores it encrypted.
3. The merchant activates the **Anselio AI chat** app embed in the theme editor at
   which point the storefront loads `/apps/anselio/config` through the Shopify
   **app proxy**.
4. The app proxy verifies Shopify's signature, resolves the store → agent
   binding, mints a short-lived signed context (shop, signed-in customer id,
   email) and returns the widget configuration.
5. The loader mounts the existing Anselio widget iframe with `shop`, `shopCtx`
   and advisory page context. New sessions are stored with `channel: SHOPIFY`.
6. On each turn `processMessage` loads the store from the session (never from
   client input) and injects the Shopify tools that the store has enabled.
7. Product, policy and order answers are read live from the Admin API; order
   details are only revealed after identity verification.

## Environment

```bash
SHOPIFY_CLIENT_ID=
SHOPIFY_CLIENT_SECRET=
# Optional — defaults to 2026-10
SHOPIFY_API_VERSION=2026-10
# Optional — defaults to read_products,read_orders,read_customers,read_legal_policies
SHOPIFY_SCOPES=read_products,read_orders,read_customers,read_legal_policies
```

`NEXT_PUBLIC_APP_URL` must be the public HTTPS origin (it falls back to
`VERCEL_URL` and then the brand URL): the OAuth redirect, webhook URLs, app proxy
target and widget URL are all derived from it.

Scopes:

| Scope | Why |
| --- | --- |
| `read_products` | catalog, variants, prices, availability |
| `read_orders` | order status, items, fulfillment, tracking, refunds |
| `read_customers` | match the signed-in shopper to their orders |
| `read_legal_policies` | `ShopPolicy` shipping / refund / privacy text |

`read_all_orders` is intentionally **not** requested: it requires Shopify
approval and only extends history beyond 60 days.

## Create the Shopify app

Distribution cannot be changed on an existing app, so decide up front:

- **Custom distribution** (recommended for pilots): install only on the stores
  you list. No App Store review. Protected customer data access is available on
  request.
- **Public distribution**: App Store listing, mandatory review, mandatory
  compliance webhooks, billing through Shopify. Use a **second** app with the
  same code and different `SHOPIFY_CLIENT_ID` / `SHOPIFY_CLIENT_SECRET`.

Steps (Shopify Dev Dashboard):

1. Create an app, set **Application URL** to `https://<your-domain>`.
2. Leave the app **non-embedded** (Anselio runs its own dashboard).
3. Add the redirect URL `https://<your-domain>/api/shopify/callback`.
4. Request the four scopes above, and request **protected customer data** access
   if you want order lookups (customer name, email, order history).
5. Configure the **app proxy**:
   - Prefix: `apps`
   - Subpath: `anselio`
   - Proxy URL: `https://<your-domain>/api/shopify/proxy/config`
6. Configure webhooks to `https://<your-domain>/api/shopify/webhooks`:
   - `app/uninstalled`
   - `orders/create`, `orders/fulfilled`
   - compliance topics `customers/data_request`, `customers/redact`,
     `shop/redact` (app-wide, required for public distribution)
7. Copy the client id and secret into the environment variables above.

`shopify/shopify.app.toml` and `shopify/extensions/anselio-storefront/` hold the
same configuration and the theme app extension. Replace the placeholder
`client_id` and `application_url`, then use the Shopify CLI from that folder:

```bash
cd shopify
shopify app config link
shopify app deploy
```

## Database

```bash
npx prisma db push
# or, on an existing database:
npx prisma db execute --schema prisma/schema.prisma --file prisma/migrations/009_shopify_integration.sql
```

The integration adds the `SHOPIFY` value to `Channel` and `AgentChannelType`,
plus `ShopifyStore` (one row per agent, unique `shopDomain`) and
`ShopifyConversation` (session ↔ store ↔ shopper, unique per store+visitor).

## Connect a store

1. Open the agent → **Deploy** → **Shopify**.
2. Enter the store's permanent `*.myshopify.com` domain (not a custom domain).
3. Approve the scopes in Shopify. You are redirected back to the deploy screen,
   which shows the store, plan, currency, cached policies and embed status.
4. Click **Activate in theme editor** and enable the **Anselio AI chat** app
   embed. The status flips to **Live** once the storefront has requested its
   config at least once.
5. Test the widget on a product page.

If the same store is connected to another agent, the connect step is refused —
one store answers for exactly one agent.

## Store settings

- **Auto-replies** — when off, the widget config reports `enabled: false` and the
  storefront loader does not mount the widget; sessions are not created.
- **Product catalog** — enables `shopify_search_products`.
- **Order lookups** — enables `shopify_get_order_status` and
  `shopify_list_customer_orders`.
- **Policies** — refresh caches `ShopPolicy` text for the prompt. Policies are
  re-fetched on install.

All toggles are per store and scoped to the owning organization.

## Safety and privacy

- **Identity before order data.** The agent reveals order details only when the
  shopper is signed in to their Shopify account (signed `logged_in_customer_id`)
  **or** supplies both the order number and the email used at checkout. The
  handler re-checks the matched order's email/customer id before returning it.
- **Signed context.** The widget context (`shop`, `customerId`, `email`, `exp`,
  signed with the client secret) is the only trusted storefront identity. Page
  context (current product, cart summary) is sent as unsigned, advisory text and
  is never used to authorize access.
- **Store resolved server-side.** Every chat turn resolves the store from the
  session row, so a request cannot point an existing session at another store.
- **Read-only.** No write scopes are requested. The agent cannot change products,
  orders, customers or themes.
- **Tokens.** Stored encrypted with `TOKEN_ENCRYPTION_KEY`; refreshed five
  minutes before expiry and again on a 401. `app/uninstalled` clears the access
  and refresh tokens, so every gate fails closed until the store reinstalls.
- **Rate limits.** The Admin API uses a cost-based bucket; the client honors
  `extensions.cost.throttleStatus` and `Retry-After`, plus a small per-store
  in-process burst guard.

## Webhooks

`POST /api/shopify/webhooks` verifies `X-Shopify-Hmac-Sha256` (base64 HMAC of the
**raw** body) before parsing anything.

| Topic | Behavior |
| --- | --- |
| `app/uninstalled` | marks the store uninstalled, wipes tokens, disables the `SHOPIFY` channel |
| `orders/create`, `orders/fulfilled` | acknowledged; order data is read live from the Admin API, no local projection |
| `customers/data_request` | acknowledged (transcripts are the only customer data held) |
| `customers/redact` | deletes the shopper's storefront conversations, messages and sessions |
| `shop/redact` | deletes the store row and its conversations |

Non-2xx responses make Shopify retry, which is what we want for transient
failures.

## Limitations (be honest with merchants)

- **Shopify Inbox is not supported.** There is no public API for third-party apps
  to answer Inbox conversations, so shoppers talk to the agent through the
  Anselio widget on the storefront.
- **No chat on checkout.** Theme app embeds cannot render on checkout,
  thank-you or order-status pages. The widget appears on product, collection,
  cart, search and content pages.
- **Human replies come from the Anselio inbox.** After escalation a teammate
  replies from the inbox and the message reaches the open widget through
  Supabase Realtime, same as Anselio web chat. There is no typing indicator, and
  the inline storefront widget starts a new thread after a page reload.
- **Order history scope.** Without `read_all_orders`, lookups cover the recent
  order window Shopify allows and only for customers the app can read under
  protected customer data rules.
- **Write actions are not implemented.** Cart mutations, cancellations and
  address changes are phase 2.
- **Proactive follow-ups** (order shipped, refund issued) are not sent through
  Shopify today. Order webhooks are verified and acknowledged so the follow-up
  automation (email/SMS/WhatsApp) can hook into them in phase 2.
- **One store per agent.** Multi-store merchants connect each store to a separate
  agent.

## Manual test checklist

1. Connect a development store from **Deploy → Shopify**; confirm the store row
   appears with the right plan and currency.
2. Activate the app embed and open a product page: the widget mounts, and the
   deploy screen shows **Live**.
3. Ask "do you have <product>?" — the answer quotes live title/price/availability
   from the store.
4. Ask about shipping/returns — the answer follows the cached policy text.
5. Ask for an order status while signed out: the agent asks for the order number
   and email, and refuses anything that does not match.
6. Sign in to the store account and repeat: the order list comes back without an
   email.
7. Turn off **Order lookups** and confirm order questions are deflected instead.
8. Ask for a human, then reply from the Anselio inbox; the session shows
   `channel: SHOPIFY` and the transcript is complete.
9. Uninstall the app in Shopify; confirm the channel is disabled and storefront
   config returns `enabled: false`.
