import { createHmac } from "crypto";

import { describe, expect, it } from "vitest";

import {
  parseRepullSignatureHeader,
  REPULL_SIGNATURE_TOLERANCE_SECONDS,
  verifyRepullSignature,
} from "../signature";

const SECRET = "whsec_test_secret";
const RAW_BODY = '{"event":"reservation.message.received","eventId":"evt-1"}';
const NOW = 1_800_000_000;

function signature(timestamp: number, body = RAW_BODY, secret = SECRET): string {
  return createHmac("sha256", secret)
    .update(`${timestamp}.${body}`, "utf8")
    .digest("hex");
}

function header(timestamp: number, hex = signature(timestamp)): string {
  return `t=${timestamp},v1=${hex}`;
}

describe("parseRepullSignatureHeader", () => {
  it("parses timestamp and v1 signatures", () => {
    expect(parseRepullSignatureHeader(header(NOW))).toEqual({
      timestamp: NOW,
      signatures: [signature(NOW)],
    });
  });

  it("accepts multiple v1 values during secret rotation", () => {
    const parsed = parseRepullSignatureHeader(
      `t=${NOW},v1=aaa,v1=${signature(NOW)}`,
    );
    expect(parsed?.signatures).toHaveLength(2);
  });

  it("rejects missing timestamp or signature", () => {
    expect(parseRepullSignatureHeader(null)).toBeNull();
    expect(parseRepullSignatureHeader("")).toBeNull();
    expect(parseRepullSignatureHeader(`v1=${signature(NOW)}`)).toBeNull();
    expect(parseRepullSignatureHeader(`t=${NOW}`)).toBeNull();
    expect(parseRepullSignatureHeader("garbage")).toBeNull();
  });
});

describe("verifyRepullSignature", () => {
  it("accepts a valid HMAC over the raw body", () => {
    expect(
      verifyRepullSignature({
        header: header(NOW),
        rawBody: RAW_BODY,
        secret: SECRET,
        nowSeconds: NOW,
      }),
    ).toEqual({ ok: true });
  });

  it("accepts any one of several v1 signatures", () => {
    expect(
      verifyRepullSignature({
        header: `t=${NOW},v1=deadbeef,v1=${signature(NOW)}`,
        rawBody: RAW_BODY,
        secret: SECRET,
        nowSeconds: NOW,
      }),
    ).toEqual({ ok: true });
  });

  it("rejects a tampered body", () => {
    const result = verifyRepullSignature({
      header: header(NOW),
      rawBody: `${RAW_BODY} `,
      secret: SECRET,
      nowSeconds: NOW,
    });
    expect(result).toEqual({ ok: false, reason: "mismatch" });
  });

  it("rejects a signature made with a different secret", () => {
    const result = verifyRepullSignature({
      header: header(NOW),
      rawBody: RAW_BODY,
      secret: "other-secret",
      nowSeconds: NOW,
    });
    expect(result).toEqual({ ok: false, reason: "mismatch" });
  });

  it("rejects stale timestamps in both directions", () => {
    const stale = NOW - REPULL_SIGNATURE_TOLERANCE_SECONDS - 1;
    const future = NOW + REPULL_SIGNATURE_TOLERANCE_SECONDS + 1;

    expect(
      verifyRepullSignature({
        header: header(stale),
        rawBody: RAW_BODY,
        secret: SECRET,
        nowSeconds: NOW,
      }),
    ).toEqual({ ok: false, reason: "stale_timestamp" });
    expect(
      verifyRepullSignature({
        header: header(future),
        rawBody: RAW_BODY,
        secret: SECRET,
        nowSeconds: NOW,
      }),
    ).toEqual({ ok: false, reason: "stale_timestamp" });
  });

  it("accepts a timestamp at the tolerance boundary", () => {
    const boundary = NOW - REPULL_SIGNATURE_TOLERANCE_SECONDS;
    expect(
      verifyRepullSignature({
        header: header(boundary),
        rawBody: RAW_BODY,
        secret: SECRET,
        nowSeconds: NOW,
      }),
    ).toEqual({ ok: true });
  });

  it("reports missing and malformed headers", () => {
    expect(
      verifyRepullSignature({ header: null, rawBody: RAW_BODY, secret: SECRET }),
    ).toEqual({ ok: false, reason: "missing_header" });
    expect(
      verifyRepullSignature({
        header: "bad=header",
        rawBody: RAW_BODY,
        secret: SECRET,
      }),
    ).toEqual({ ok: false, reason: "malformed_header" });
  });
});
