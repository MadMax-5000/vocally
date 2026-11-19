import { describe, expect, it } from "vitest";

import {
  normalizeFlowTime,
  parseZernioFlowSubmission,
} from "@/lib/zernio/whatsapp/booking-flow";

describe("parseZernioFlowSubmission", () => {
  it("reads the object form in metadata.flowResponseData", () => {
    expect(
      parseZernioFlowSubmission({
        interactiveType: "nfm_reply",
        flowResponseData: {
          flow_token: "block-1",
          appointment_date: "2026-11-18",
          appointment_time: "15:30",
        },
      }),
    ).toEqual({
      flowToken: "block-1",
      date: "2026-11-18",
      time: "15:30",
    });
  });

  it("unwraps Meta's nfm_reply envelope from flowResponseJson", () => {
    const flowResponseJson = JSON.stringify({
      interactive: {
        type: "nfm_reply",
        nfm_reply: {
          name: "flow",
          body: "Sent",
          response_json: JSON.stringify({
            flow_token: "block-2",
            appointment_date: "2026-11-19",
            appointment_time: "09:00",
          }),
        },
      },
    });

    expect(
      parseZernioFlowSubmission({ flowResponseJson }),
    ).toEqual({ flowToken: "block-2", date: "2026-11-19", time: "09:00" });
  });

  it("normalises 12-hour submissions", () => {
    expect(
      parseZernioFlowSubmission({
        flowResponseData: JSON.stringify({
          appointment_date: "2026-11-20",
          appointment_time: "3:30 PM",
        }),
      }),
    ).toEqual({ flowToken: null, date: "2026-11-20", time: "15:30" });
  });

  it("ignores button taps, address captures, and unknown payloads", () => {
    expect(parseZernioFlowSubmission(null)).toBeNull();
    expect(
      parseZernioFlowSubmission({ interactiveType: "button_reply", interactiveId: "PRICING" }),
    ).toBeNull();
    expect(
      parseZernioFlowSubmission({
        nfmReplyName: "address_message",
        flowResponseData: { street: "1 Rue X" },
      }),
    ).toBeNull();
    expect(
      parseZernioFlowSubmission({
        flowResponseData: { appointment_date: "18/11/2026", appointment_time: "15:30" },
      }),
    ).toBeNull();
  });
});

describe("normalizeFlowTime", () => {
  it("keeps 24-hour values and converts 12-hour ones", () => {
    expect(normalizeFlowTime("00:15")).toBe("00:15");
    expect(normalizeFlowTime("12:00 AM")).toBe("00:00");
    expect(normalizeFlowTime("12:00 PM")).toBe("12:00");
    expect(normalizeFlowTime("9:05pm")).toBe("21:05");
    expect(normalizeFlowTime("25:00")).toBeNull();
    expect(normalizeFlowTime("noon")).toBeNull();
  });
});
