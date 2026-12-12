import type { ToolDefinition } from "./types";

export const CHECK_ORDER_STATUS: ToolDefinition = {
  type: "function",
  function: {
    name: "check_order_status",
    description:
      "Check the current status and estimated delivery of a customer order by order ID.",
    parameters: {
      type: "object",
      properties: {
        orderId: {
          type: "string",
          description: "The order ID to look up, e.g. ORD-12345",
        },
      },
      required: ["orderId"],
    },
  },
};

export const BOOK_APPOINTMENT: ToolDefinition = {
  type: "function",
  function: {
    name: "book_appointment",
    description:
      "Book a new appointment for the customer. Returns confirmation details.",
    parameters: {
      type: "object",
      properties: {
        date: {
          type: "string",
          description:
            "YYYY-MM-DD — compute from Current date and time (e.g. demain → tomorrow's date). Never ask the customer for this format.",
        },
        time: {
          type: "string",
          description:
            "HH:MM 24-hour — convert colloquial times (midi → 12:00, 10h matin → 10:00). Never ask the customer for 24-hour format.",
        },
        customerName: {
          type: "string",
          description: "The customer's full name",
        },
        customerEmail: {
          type: "string",
          description: "Optional customer email for confirmation",
        },
        notes: {
          type: "string",
          description: "Optional notes or reason for the appointment",
        },
      },
      required: ["date", "time", "customerName"],
    },
  },
};

export const LIST_AVAILABLE_SLOTS: ToolDefinition = {
  type: "function",
  function: {
    name: "list_available_slots",
    description:
      "List real available appointment times from the connected calendar. Always call this before booking when a calendar is connected. Never invent times.",
    parameters: {
      type: "object",
      properties: {
        fromDate: {
          type: "string",
          description:
            "Optional YYYY-MM-DD you compute from relative dates. For a single day like demain, set both fromDate and toDate to that day. Omit to search from today. Never ask the customer for this format.",
        },
        toDate: {
          type: "string",
          description:
            "Optional YYYY-MM-DD you compute from relative dates. For a single day like demain, set both fromDate and toDate to that day. Omit to search a few days ahead. Never ask the customer for this format.",
        },
      },
    },
  },
};

export const CREATE_TICKET: ToolDefinition = {
  type: "function",
  function: {
    name: "create_ticket",
    description:
      "Create a support ticket for a customer issue. Use when the issue requires follow-up or cannot be resolved immediately.",
    parameters: {
      type: "object",
      properties: {
        subject: {
          type: "string",
          description: "A short summary of the issue",
        },
        description: {
          type: "string",
          description: "A detailed description of the issue",
        },
        priority: {
          type: "string",
          description: "The urgency of the issue",
          enum: ["low", "medium", "high", "urgent"],
        },
        customerEmail: {
          type: "string",
          description: "Optional customer email for follow-up",
        },
      },
      required: ["subject", "description", "priority"],
    },
  },
};

export const LOOKUP_ACCOUNT: ToolDefinition = {
  type: "function",
  function: {
    name: "lookup_account",
    description:
      "Look up a customer account by account ID or email address. Returns account details like name, plan, status, and join date.",
    parameters: {
      type: "object",
      properties: {
        accountId: {
          type: "string",
          description: "The account ID to look up, e.g. ACC-98765",
        },
        email: {
          type: "string",
          description: "The customer email address to look up",
        },
      },
    },
  },
};

export const REQUEST_SECURE_INPUT: ToolDefinition = {
  type: "function",
  function: {
    name: "request_secure_input",
    description:
      "Ask the customer to enter sensitive information (account number, PIN, card digits, etc.) using their phone keypad so it is not spoken aloud. Call this tool when you need secure data, then tell the customer what to enter and to press # when done.",
    parameters: {
      type: "object",
      properties: {
        prompt: {
          type: "string",
          description: "What the customer should enter, e.g. 'your account number' or 'the last 4 digits of your card'",
        },
        maxDigits: {
          type: "number",
          description: "Maximum number of digits to collect (default 6)",
        },
        finishOnKey: {
          type: "string",
          description: "Key that finishes input (default '#')",
        },
        description: {
          type: "string",
          description: "Internal label for what is being collected (not spoken to customer)",
        },
      },
      required: ["prompt", "description"],
    },
  },
};

export const SAVE_LEAD: ToolDefinition = {
  type: "function",
  function: {
    name: "save_lead",
    description:
      "Save or update lead contact details collected from the customer during the conversation. Call whenever you learn new information; partial updates are allowed.",
    parameters: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Customer full name",
        },
        email: {
          type: "string",
          description: "Customer email address",
        },
        phone: {
          type: "string",
          description: "Customer phone number",
        },
        company: {
          type: "string",
          description: "Customer company or organization",
        },
        notes: {
          type: "string",
          description: "Additional context about the lead or request",
        },
      },
    },
  },
};

export const SHOW_CUSTOM_FORM: ToolDefinition = {
  type: "function",
  function: {
    name: "show_custom_form",
    description:
      "Display the configured custom form in the chat UI so the customer can submit structured information at once. Use when collecting multiple fields (contact details, booking info, surveys) instead of asking one field at a time.",
    parameters: {
      type: "object",
      properties: {
        reason: {
          type: "string",
          description:
            "Brief internal note on why the form is being shown (not shown to the customer)",
        },
      },
    },
  },
};

export const SHOW_BOOKING_PICKER: ToolDefinition = {
  type: "function",
  function: {
    name: "show_booking_picker",
    description:
      "Show an interactive calendar and time-slot picker so the customer can choose an appointment time with one tap. Use this instead of asking for a date and time in text when the customer wants to book and has not already chosen a specific open slot. Never combine it with book_appointment.",
    parameters: {
      type: "object",
      properties: {
        reason: {
          type: "string",
          description:
            "Brief internal note on why the picker is being shown (not shown to the customer)",
        },
      },
    },
  },
};

export const CREATE_RESERVATION_REQUEST: ToolDefinition = {
  type: "function",
  function: {
    name: "create_reservation_request",
    description:
      "Record a hotel stay request for the human team to confirm. Use only after the guest has confirmed the summary of arrival date, departure date and guest counts. This does NOT confirm a booking and does not check availability — never say the stay is confirmed, available or that a price is guaranteed. Returns a reference code and a Booking.com link to share.",
    parameters: {
      type: "object",
      properties: {
        checkIn: {
          type: "string",
          description: "Arrival date as YYYY-MM-DD (convert from what the guest said).",
        },
        checkOut: {
          type: "string",
          description: "Departure date as YYYY-MM-DD.",
        },
        adults: {
          type: "integer",
          description: "Number of adults (default 2 when the guest did not specify).",
        },
        children: {
          type: "integer",
          description: "Number of children, 0 when none.",
        },
        roomType: {
          type: "string",
          description: "Room preference mentioned by the guest, if any.",
        },
        guestName: {
          type: "string",
          description: "Guest full name.",
        },
        guestEmail: {
          type: "string",
          description: "Guest email address, if the guest provided one.",
        },
        guestPhone: {
          type: "string",
          description:
            "Guest phone number. Leave empty on WhatsApp — the messaging handle is used automatically.",
        },
        notes: {
          type: "string",
          description: "Any other request from the guest (late arrival, cot, etc.).",
        },
      },
      required: ["checkIn", "checkOut", "adults", "guestName"],
    },
  },
};

export const REQUEST_REFUND: ToolDefinition = {
  type: "function",
  function: {
    name: "request_refund",
    description:
      "Record a customer refund request on a Shopify order. Only call it after the order number and the checkout email were confirmed, the reason was collected, and the customer explicitly confirmed the amount. Never tell the customer the money is refunded before this tool returns status 'executed'.",
    parameters: {
      type: "object",
      properties: {
        orderNumber: {
          type: "string",
          description: "The order number exactly as the customer gave it, e.g. 1001 or #1001.",
        },
        email: {
          type: "string",
          description: "The email address used on the order (identity check).",
        },
        amount: {
          type: "number",
          description: "Amount to refund in the store currency, e.g. 249.00.",
        },
        reason: {
          type: "string",
          description: "Why the customer wants the refund.",
          enum: [
            "damaged",
            "wrong_item",
            "not_received",
            "late_delivery",
            "duplicate_charge",
            "changed_mind",
            "other",
          ],
        },
        confirmed: {
          type: "boolean",
          description:
            "True only once the customer has explicitly confirmed this amount and reason in their own words.",
        },
      },
      required: ["orderNumber", "email", "amount", "reason", "confirmed"],
    },
  },
};

export const ALL_TOOL_DEFINITIONS: ToolDefinition[] = [
  CREATE_TICKET,
];

