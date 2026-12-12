import { randomUUID } from "node:crypto";

import type { ShopifyStore } from "@prisma/client";

import { shopifyGraphql } from "./client";
import { toAuthFields } from "./verify-order";

export type RefundOrderSnapshot = {
  id: string;
  name: string;
  createdAt: Date;
  currency: string;
  totalAmount: number;
  refundedAmount: number;
  cancelled: boolean;
  /** Original sale transaction, required as `parentId` by Shopify refunds. */
  saleTransaction: { id: string; gateway: string } | null;
};

type Money = { shopMoney: { amount: string; currencyCode: string } } | null;

type RefundOrderNode = {
  id: string;
  name: string;
  createdAt: string;
  cancelledAt: string | null;
  totalPriceSet: Money;
  refunds: Array<{ totalRefundedSet: Money }>;
  transactions: Array<{
    id: string;
    kind: string;
    status: string;
    gateway: string | null;
  }>;
};

const REFUND_ORDER_FRAGMENT = /* GraphQL */ `
  fragment RefundOrderFields on Order {
    id
    name
    createdAt
    cancelledAt
    totalPriceSet {
      shopMoney {
        amount
        currencyCode
      }
    }
    refunds {
      totalRefundedSet {
        shopMoney {
          amount
          currencyCode
        }
      }
    }
    transactions(first: 10) {
      id
      kind
      status
      gateway
    }
  }
`;

const REFUND_ORDER_QUERY = /* GraphQL */ `
  query RefundOrder($query: String!) {
    orders(first: 1, query: $query) {
      edges {
        node {
          ...RefundOrderFields
        }
      }
    }
  }
  ${REFUND_ORDER_FRAGMENT}
`;

const REFUND_CREATE_MUTATION = (idempotencyKey: string) => /* GraphQL */ `
  mutation RefundCreate($input: RefundInput!) {
    refundCreate(input: $input) @idempotent(key: "${idempotencyKey}") {
      refund {
        id
        totalRefundedSet {
          shopMoney {
            amount
            currencyCode
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const toAmount = (money: Money): number =>
  money ? Number.parseFloat(money.shopMoney.amount) : 0;

/**
 * Finds the order by number + checkout email and returns what a refund needs.
 * Identity is verified the same way as order lookups: both fields must match.
 */
export async function fetchRefundOrder(input: {
  store: ShopifyStore;
  orderNumber: string;
  email: string;
}): Promise<RefundOrderSnapshot | null> {
  const email = input.email.trim().toLowerCase();
  const orderNumber = input.orderNumber.replace(/[^0-9]/g, "");
  if (!email || !orderNumber) return null;

  const data = await shopifyGraphql<{
    orders: { edges: Array<{ node: RefundOrderNode }> };
  }>({
    store: toAuthFields(input.store),
    query: REFUND_ORDER_QUERY,
    variables: { query: `name:#${orderNumber} email:${email}` },
  });

  const node = data.orders.edges[0]?.node;
  if (!node) return null;

  const totalAmount = toAmount(node.totalPriceSet);
  const refundedAmount = node.refunds.reduce(
    (sum, refund) => sum + toAmount(refund.totalRefundedSet),
    0,
  );
  const sale =
    node.transactions.find((t) => t.kind === "SALE" && t.status === "SUCCESS") ??
    node.transactions.find((t) => t.kind === "SALE");

  return {
    id: node.id,
    name: node.name,
    createdAt: new Date(node.createdAt),
    currency: node.totalPriceSet?.shopMoney.currencyCode ?? "",
    totalAmount,
    refundedAmount,
    cancelled: Boolean(node.cancelledAt),
    saleTransaction:
      sale && sale.gateway ? { id: sale.id, gateway: sale.gateway } : null,
  };
}

/**
 * Creates the refund in Shopify. `idempotencyKey` must be the key stored on the
 * RefundRequest row: a retry with the same key returns the first result instead
 * of refunding twice.
 */
export async function refundOrder(input: {
  store: ShopifyStore;
  orderId: string;
  parentTransactionId: string;
  gateway: string;
  amount: number;
  currency: string;
  note: string;
  idempotencyKey: string;
}): Promise<{ refundId: string; totalRefunded: number }> {
  const key = input.idempotencyKey.replace(/[^a-zA-Z0-9-]/g, "");
  const data = await shopifyGraphql<{
    refundCreate: {
      refund: { id: string; totalRefundedSet: Money } | null;
      userErrors: Array<{ field: string[] | null; message: string }>;
    };
  }>({
    store: toAuthFields(input.store),
    query: REFUND_CREATE_MUTATION(key || randomUUID()),
    variables: {
      input: {
        orderId: input.orderId,
        note: input.note,
        notify: false,
        transactions: [
          {
            orderId: input.orderId,
            parentId: input.parentTransactionId,
            kind: "REFUND",
            gateway: input.gateway,
            amount: input.amount.toFixed(2),
          },
        ],
      },
    },
  });

  const error = data.refundCreate.userErrors[0];
  if (error) throw new Error(`Shopify rejected the refund: ${error.message}`);
  if (!data.refundCreate.refund) throw new Error("Shopify returned no refund");

  return {
    refundId: data.refundCreate.refund.id,
    totalRefunded: toAmount(data.refundCreate.refund.totalRefundedSet),
  };
}
