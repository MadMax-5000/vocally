import {
  ALL_TOOL_DEFINITIONS,
  BOOK_APPOINTMENT,
  CHECK_ORDER_STATUS,
  CREATE_RESERVATION_REQUEST,
  CREATE_TICKET,
  LIST_AVAILABLE_SLOTS,
  LOOKUP_ACCOUNT,
  REQUEST_REFUND,
  REQUEST_SECURE_INPUT,
  SAVE_LEAD,
  SHOW_BOOKING_PICKER,
  SHOW_CUSTOM_FORM,
} from "./definitions";
import type { ToolDefinition, ToolHandler } from "./types";
import {
  handleCheckOrderStatus,
  handleBookAppointment,
  handleCreateTicket,
  handleLookupAccount,
  handleRequestSecureInput,
} from "./handlers";
import { handleListAvailableSlots } from "./handlers/list-available-slots";
import { handleRequestRefund } from "./handlers/request-refund";
import { handleCreateReservationRequest } from "./handlers/create-reservation-request";
import { handleSaveLead } from "./handlers/save-lead";
import { handleShowCustomForm } from "./handlers/show-custom-form";
import { handleShowBookingPicker } from "./handlers/show-booking-picker";
import {
  SHOPIFY_GET_ORDER_STATUS,
  SHOPIFY_LIST_CUSTOMER_ORDERS,
  SHOPIFY_SEARCH_PRODUCTS,
  handleShopifyGetOrderStatus,
  handleShopifyListCustomerOrders,
  handleShopifySearchProducts,
} from "@/lib/shopify/tools";

type ToolEntry = {
  definition: ToolDefinition;
  handler: ToolHandler;
};

const registry: Record<string, ToolEntry> = {
  check_order_status: {
    definition: CHECK_ORDER_STATUS,
    handler: handleCheckOrderStatus,
  },
  book_appointment: {
    definition: BOOK_APPOINTMENT,
    handler: handleBookAppointment,
  },
  list_available_slots: {
    definition: LIST_AVAILABLE_SLOTS,
    handler: handleListAvailableSlots,
  },
  create_ticket: {
    definition: CREATE_TICKET,
    handler: handleCreateTicket,
  },
  lookup_account: {
    definition: LOOKUP_ACCOUNT,
    handler: handleLookupAccount,
  },
  request_secure_input: {
    definition: REQUEST_SECURE_INPUT,
    handler: handleRequestSecureInput,
  },
  save_lead: {
    definition: SAVE_LEAD,
    handler: handleSaveLead,
  },
  show_custom_form: {
    definition: SHOW_CUSTOM_FORM,
    handler: handleShowCustomForm,
  },
  show_booking_picker: {
    definition: SHOW_BOOKING_PICKER,
    handler: handleShowBookingPicker,
  },
  create_reservation_request: {
    definition: CREATE_RESERVATION_REQUEST,
    handler: handleCreateReservationRequest,
  },
  request_refund: {
    definition: REQUEST_REFUND,
    handler: handleRequestRefund,
  },
  shopify_search_products: {
    definition: SHOPIFY_SEARCH_PRODUCTS,
    handler: handleShopifySearchProducts,
  },
  shopify_get_order_status: {
    definition: SHOPIFY_GET_ORDER_STATUS,
    handler: handleShopifyGetOrderStatus,
  },
  shopify_list_customer_orders: {
    definition: SHOPIFY_LIST_CUSTOMER_ORDERS,
    handler: handleShopifyListCustomerOrders,
  },
};

export function getToolDefinition(name: string): ToolDefinition | undefined {
  return registry[name]?.definition;
}

export function getToolHandler(name: string): ToolHandler | undefined {
  return registry[name]?.handler;
}

export function getAllToolDefinitions(): ToolDefinition[] {
  return ALL_TOOL_DEFINITIONS;
}

export function getToolDefinitionsForAgent(options?: {
  allowCreateTicket?: boolean;
  includeCollectLeads?: boolean;
  includeCustomForm?: boolean;
  includeBookingPicker?: boolean;
  includeBookAppointment?: boolean;
  includeListAvailableSlots?: boolean;
  /** Hotel / stay vertical: collect a reservation request. */
  includeReservationRequest?: boolean;
  includeSecureInput?: boolean;
  /** Enable mock order/account tools (for demo only). */
  includeMockTooling?: boolean;
  /** Shopify storefront: catalog lookups. */
  includeShopifyProducts?: boolean;
  /** Shopify storefront: order lookups (requires protected customer data). */
  includeShopifyOrders?: boolean;
  /** Refunds action enabled: the agent can file or execute a refund. */
  includeRefund?: boolean;
}): ToolDefinition[] {
  const allowCreateTicket = options?.allowCreateTicket ?? true;
  const includeMockTooling = options?.includeMockTooling ?? false;

  let tools = allowCreateTicket
    ? [...ALL_TOOL_DEFINITIONS]
    : ALL_TOOL_DEFINITIONS.filter((t) => t.function.name !== "create_ticket");

  if (includeMockTooling) {
    tools = [...tools, CHECK_ORDER_STATUS, LOOKUP_ACCOUNT];
  }

  if (options?.includeCollectLeads) {
    tools = [...tools, SAVE_LEAD];
  }

  if (options?.includeCustomForm) {
    tools = [...tools, SHOW_CUSTOM_FORM];
  }

  if (options?.includeBookingPicker) {
    tools = [...tools, SHOW_BOOKING_PICKER];
  }

  if (options?.includeBookAppointment) {
    tools = [...tools, BOOK_APPOINTMENT];
    if (options.includeListAvailableSlots) {
      tools = [...tools, LIST_AVAILABLE_SLOTS];
    }
  }

  if (options?.includeSecureInput) {
    tools = [...tools, REQUEST_SECURE_INPUT];
  }

  if (options?.includeReservationRequest) {
    tools = [...tools, CREATE_RESERVATION_REQUEST];
  }

  if (options?.includeShopifyProducts) {
    tools = [...tools, SHOPIFY_SEARCH_PRODUCTS];
  }

  if (options?.includeShopifyOrders) {
    tools = [...tools, SHOPIFY_GET_ORDER_STATUS, SHOPIFY_LIST_CUSTOMER_ORDERS];
  }

  if (options?.includeRefund) {
    tools = [...tools, REQUEST_REFUND];
  }

  return tools;
}

export function toolExists(name: string): boolean {
  return name in registry;
}
