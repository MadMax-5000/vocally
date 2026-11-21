export class RepullError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string,
    /** Seconds to wait before retrying, from the Retry-After header. */
    public retryAfter?: number,
    public requestId?: string,
  ) {
    super(message);
    this.name = "RepullError";
  }
}

function readRetryAfter(headers?: Headers): number | undefined {
  const raw = headers?.get("retry-after");
  if (!raw) return undefined;
  const seconds = Number.parseInt(raw, 10);
  return Number.isFinite(seconds) ? seconds : undefined;
}

export function repullErrorFromResponse(
  status: number,
  body: unknown,
  headers?: Headers,
): RepullError {
  const envelope =
    body && typeof body === "object"
      ? (body as Record<string, unknown>).error
      : null;
  const parsed =
    envelope && typeof envelope === "object"
      ? (envelope as Record<string, unknown>)
      : null;

  const message =
    typeof parsed?.message === "string"
      ? parsed.message
      : typeof parsed?.code === "string"
        ? parsed.code
        : `Repull API error (${status})`;

  return new RepullError(
    message,
    status,
    typeof parsed?.code === "string" ? parsed.code : undefined,
    readRetryAfter(headers),
    typeof parsed?.request_id === "string" ? parsed.request_id : undefined,
  );
}
