export class ShopifyError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string,
    /** Seconds the caller should wait before retrying, when Shopify told us. */
    public retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = "ShopifyError";
  }
}

/** The store must reinstall the app: no usable access or refresh token. */
export class ShopifyReauthRequiredError extends ShopifyError {
  constructor(message = "The Shopify store needs to reconnect the Anselio app") {
    super(message, 401, "REAUTH_REQUIRED");
    this.name = "ShopifyReauthRequiredError";
  }
}

/** The app is missing its Shopify credentials in the environment. */
export class ShopifyNotConfiguredError extends ShopifyError {
  constructor(message = "Shopify integration is not configured on this Anselio instance") {
    super(message, 503, "NOT_CONFIGURED");
    this.name = "ShopifyNotConfiguredError";
  }
}

export function isShopifyAuthError(err: unknown): boolean {
  return err instanceof ShopifyError && (err.status === 401 || err.status === 403);
}

export function shopifyErrorMessage(err: unknown): string {
  if (err instanceof Error && err.message) return err.message;
  return "Unexpected Shopify error";
}
