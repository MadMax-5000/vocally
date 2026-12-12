export type ToolParameterProperty = {
  type: "string" | "number" | "boolean" | "integer";
  description?: string;
  enum?: string[];
};

export type ToolDefinition = {
  type: "function";
  function: {
    name: string;
    description: string;
    parameters: {
      type: "object";
      properties: Record<string, ToolParameterProperty>;
      required?: string[];
    };
  };
};

export type ToolCall = {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
};

export type ToolResult = {
  toolCallId: string;
  name: string;
  content: string;
};

export type ToolHandler = (
  args: Record<string, unknown>,
  context: ToolContext,
) => Promise<string>;

import type { Channel, ShopifyStore } from "@prisma/client";

import type { ResolvedBookAppointmentAction } from "@/lib/deploy/book-appointment-action";
import type { ResolvedCollectLeadsAction } from "@/lib/deploy/collect-leads-action";
import type { ResolvedCustomFormAction } from "@/lib/deploy/custom-form-action";
import type { ResolvedRefundAction } from "@/lib/deploy/refund-action";
import type { CalendarConnectionRecord } from "@/lib/calendar/types";

export type ShopifyToolContext = {
  store: ShopifyStore;
  customerId: string | null;
  email: string | null;
  lastProductHandle: string | null;
};

export type ToolContext = {
  orgId: string;
  sessionId: string;
  agentId?: string;
  channel?: Channel;
  collectLeads?: ResolvedCollectLeadsAction;
  customForm?: ResolvedCustomFormAction;
  bookAppointment?: ResolvedBookAppointmentAction;
  refund?: ResolvedRefundAction;
  calendarConnection?: CalendarConnectionRecord | null;
  /** Present only for Shopify storefront sessions with a connected store. */
  shopify?: ShopifyToolContext;
};
