import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { signShopifyOAuthState, verifyShopifyOAuthState } from "../oauth-state";

beforeEach(() => {
  vi.stubEnv("SHOPIFY_CLIENT_SECRET", "test-shopify-client-secret");
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe("Shopify OAuth state", () => {
  it("round-trips shop, agent and org", () => {
    const state = signShopifyOAuthState({
      shop: "demo.myshopify.com",
      agentId: "agent_1",
      orgId: "org_1",
    });

    expect(verifyShopifyOAuthState(state)).toMatchObject({
      version: 1,
      shop: "demo.myshopify.com",
      agentId: "agent_1",
      orgId: "org_1",
    });
  });

  it("rejects tampered or malformed state", () => {
    const state = signShopifyOAuthState({
      shop: "demo.myshopify.com",
      agentId: "agent_1",
      orgId: "org_1",
    });
    expect(verifyShopifyOAuthState(`${state}x`)).toBeNull();
    expect(verifyShopifyOAuthState("garbage")).toBeNull();
    expect(verifyShopifyOAuthState(null)).toBeNull();
  });

  it("expires after the install window", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    const state = signShopifyOAuthState({
      shop: "demo.myshopify.com",
      agentId: "agent_1",
      orgId: "org_1",
    });
    expect(verifyShopifyOAuthState(state)).not.toBeNull();

    vi.setSystemTime(new Date("2026-01-01T00:20:00Z"));
    expect(verifyShopifyOAuthState(state)).toBeNull();
  });

  it("rejects state signed with a different secret", () => {
    const state = signShopifyOAuthState({
      shop: "demo.myshopify.com",
      agentId: "agent_1",
      orgId: "org_1",
    });

    vi.stubEnv("SHOPIFY_CLIENT_SECRET", "rotated-secret");
    expect(verifyShopifyOAuthState(state)).toBeNull();
  });
});
