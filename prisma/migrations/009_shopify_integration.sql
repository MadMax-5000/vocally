-- Shopify storefront channel (official Shopify app: OAuth + GraphQL Admin API + app proxy).
-- Run once with:
--   npx prisma db execute --schema prisma/schema.prisma --file prisma/migrations/009_shopify_integration.sql

ALTER TYPE "Channel" ADD VALUE IF NOT EXISTS 'SHOPIFY';
ALTER TYPE "AgentChannelType" ADD VALUE IF NOT EXISTS 'SHOPIFY';

CREATE TABLE IF NOT EXISTS "ShopifyStore" (
  "id" TEXT NOT NULL,
  "orgId" TEXT NOT NULL,
  "agentId" TEXT NOT NULL,
  "shopDomain" TEXT NOT NULL,
  "shopId" TEXT,
  "shopName" TEXT,
  "shopEmail" TEXT,
  "planName" TEXT,
  "currencyCode" TEXT,
  "countryCode" TEXT,
  "primaryDomain" TEXT,
  "scopes" TEXT[] DEFAULT ARRAY[]::TEXT[],
  "accessTokenEnc" TEXT NOT NULL,
  "accessTokenExpiresAt" TIMESTAMP(3),
  "refreshTokenEnc" TEXT,
  "refreshTokenExpiresAt" TIMESTAMP(3),
  "autoReplyEnabled" BOOLEAN NOT NULL DEFAULT true,
  "productsEnabled" BOOLEAN NOT NULL DEFAULT true,
  "ordersEnabled" BOOLEAN NOT NULL DEFAULT true,
  "policyContext" TEXT,
  "policyCachedAt" TIMESTAMP(3),
  "widgetLastSeenAt" TIMESTAMP(3),
  "installedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "uninstalledAt" TIMESTAMP(3),
  "lastError" TEXT,
  "lastErrorAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ShopifyStore_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "ShopifyStore_agentId_key" ON "ShopifyStore"("agentId");
CREATE UNIQUE INDEX IF NOT EXISTS "ShopifyStore_shopDomain_key" ON "ShopifyStore"("shopDomain");
CREATE UNIQUE INDEX IF NOT EXISTS "ShopifyStore_shopId_key" ON "ShopifyStore"("shopId");
CREATE INDEX IF NOT EXISTS "ShopifyStore_orgId_idx" ON "ShopifyStore"("orgId");
CREATE INDEX IF NOT EXISTS "ShopifyStore_shopId_idx" ON "ShopifyStore"("shopId");

CREATE TABLE IF NOT EXISTS "ShopifyConversation" (
  "id" TEXT NOT NULL,
  "storeId" TEXT NOT NULL,
  "sessionId" TEXT NOT NULL,
  "visitorId" TEXT NOT NULL,
  "customerId" TEXT,
  "email" TEXT,
  "cartToken" TEXT,
  "lastProductHandle" TEXT,
  "lastInboundAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ShopifyConversation_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "ShopifyConversation_sessionId_key" ON "ShopifyConversation"("sessionId");
CREATE UNIQUE INDEX IF NOT EXISTS "ShopifyConversation_storeId_visitorId_key" ON "ShopifyConversation"("storeId", "visitorId");
CREATE INDEX IF NOT EXISTS "ShopifyConversation_sessionId_idx" ON "ShopifyConversation"("sessionId");
CREATE INDEX IF NOT EXISTS "ShopifyConversation_customerId_idx" ON "ShopifyConversation"("customerId");

ALTER TABLE "ShopifyStore"
  DROP CONSTRAINT IF EXISTS "ShopifyStore_orgId_fkey",
  ADD CONSTRAINT "ShopifyStore_orgId_fkey"
  FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ShopifyStore"
  DROP CONSTRAINT IF EXISTS "ShopifyStore_agentId_fkey",
  ADD CONSTRAINT "ShopifyStore_agentId_fkey"
  FOREIGN KEY ("agentId") REFERENCES "Agent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ShopifyConversation"
  DROP CONSTRAINT IF EXISTS "ShopifyConversation_storeId_fkey",
  ADD CONSTRAINT "ShopifyConversation_storeId_fkey"
  FOREIGN KEY ("storeId") REFERENCES "ShopifyStore"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ShopifyConversation"
  DROP CONSTRAINT IF EXISTS "ShopifyConversation_sessionId_fkey",
  ADD CONSTRAINT "ShopifyConversation_sessionId_fkey"
  FOREIGN KEY ("sessionId") REFERENCES "Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;
