import { createHmac, timingSafeEqual } from "crypto";

/** Reject deliveries older than five minutes to prevent replay attacks. */
export const REPULL_SIGNATURE_TOLERANCE_SECONDS = 5 * 60;

export type RepullSignatureFailure =
  | "missing_header"
  | "malformed_header"
  | "stale_timestamp"
  | "mismatch";

export type RepullSignatureResult =
  | { ok: true }
  | { ok: false; reason: RepullSignatureFailure };

type ParsedSignature = {
  timestamp: number;
  signatures: string[];
};

/**
 * Parses `X-Repull-Signature: t=<unix>,v1=<hex>[,v1=<hex>]`.
 * The format mirrors Stripe so multiple v1 signatures are tolerated during
 * secret rotation.
 */
export function parseRepullSignatureHeader(
  header: string | null,
): ParsedSignature | null {
  if (!header) return null;

  let timestamp: number | null = null;
  const signatures: string[] = [];

  for (const part of header.split(",")) {
    const separator = part.indexOf("=");
    if (separator <= 0) continue;
    const key = part.slice(0, separator).trim();
    const value = part.slice(separator + 1).trim();
    if (!value) continue;

    if (key === "t") {
      const parsed = Number.parseInt(value, 10);
      if (!Number.isFinite(parsed)) return null;
      timestamp = parsed;
    } else if (key === "v1") {
      signatures.push(value);
    }
  }

  if (timestamp === null || signatures.length === 0) return null;
  return { timestamp, signatures };
}

function safeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length || a.length % 2 !== 0) return false;
  try {
    return timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
  } catch {
    return false;
  }
}

/** Verifies the HMAC-SHA256 over `<timestamp>.<raw-body>`. */
export function verifyRepullSignature(input: {
  header: string | null;
  rawBody: string;
  secret: string;
  nowSeconds?: number;
}): RepullSignatureResult {
  if (!input.header) return { ok: false, reason: "missing_header" };

  const parsed = parseRepullSignatureHeader(input.header);
  if (!parsed) return { ok: false, reason: "malformed_header" };

  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  if (Math.abs(now - parsed.timestamp) > REPULL_SIGNATURE_TOLERANCE_SECONDS) {
    return { ok: false, reason: "stale_timestamp" };
  }

  const expected = createHmac("sha256", input.secret)
    .update(`${parsed.timestamp}.${input.rawBody}`, "utf8")
    .digest("hex");

  const matched = parsed.signatures.some((signature) =>
    safeEqualHex(signature, expected),
  );

  return matched ? { ok: true } : { ok: false, reason: "mismatch" };
}
