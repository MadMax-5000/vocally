"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  approveRefundRequest,
  listRefundRequests,
  rejectRefundRequest,
  type RefundRequestRow,
  type RefundStatus,
} from "@/lib/actions/refunds";
import { cn } from "@/lib/utils";

const STATUS_ORDER: RefundStatus[] = ["PENDING", "EXECUTED", "FAILED", "REJECTED"];

const STATUS_PILLS: Record<RefundStatus, string> = {
  PENDING: "bg-amber-50 text-amber-800 ring-amber-100",
  APPROVED: "bg-sky-50 text-sky-800 ring-sky-100",
  EXECUTED: "bg-emerald-50 text-emerald-800 ring-emerald-100",
  REJECTED: "bg-red-50 text-red-700 ring-red-100",
  FAILED: "bg-red-50 text-red-700 ring-red-100",
};

function formatDate(iso: string, locale: string): string {
  return new Date(iso).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function RefundsClient({
  initialRows,
  initialTotal,
}: {
  initialRows: RefundRequestRow[];
  initialTotal: number;
}) {
  const t = useTranslations("dashboard.refunds");
  const locale = useLocale();
  const [rows, setRows] = React.useState(initialRows);
  const [total, setTotal] = React.useState(initialTotal);
  const [status, setStatus] = React.useState<RefundStatus | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [busyId, setBusyId] = React.useState<string | null>(null);

  const reload = React.useCallback(async (nextStatus: RefundStatus | null) => {
    setLoading(true);
    const result = await listRefundRequests({
      ...(nextStatus ? { status: nextStatus } : {}),
      limit: 50,
    });
    setLoading(false);
    if (result.success) {
      setRows(result.data.rows);
      setTotal(result.data.total);
    } else {
      toast.error(result.error);
    }
  }, []);

  const handleFilter = (next: RefundStatus | null) => {
    setStatus(next);
    void reload(next);
  };

  const handleDecision = async (row: RefundRequestRow, approve: boolean) => {
    if (
      approve &&
      !window.confirm(
        `${t("actions.approve")} — ${row.amount.toFixed(2)} ${row.currency} (${row.orderNumber})`,
      )
    ) {
      return;
    }
    setBusyId(row.id);
    const result = approve
      ? await approveRefundRequest(row.id)
      : await rejectRefundRequest(row.id);
    setBusyId(null);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(approve ? t("approved") : t("rejected"));
    await reload(status);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-hairline bg-surface-card px-6 py-5">
        <h1 className="font-display text-display-md text-ink">{t("title")}</h1>
        <p className="mt-1 text-body-sm text-muted">{t("description")}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant={status === null ? "default" : "outline"}
            size="sm"
            className="h-8 rounded-md text-xs"
            onClick={() => handleFilter(null)}
          >
            {t("all")}
          </Button>
          {STATUS_ORDER.map((option) => (
            <Button
              key={option}
              type="button"
              variant={status === option ? "default" : "outline"}
              size="sm"
              className="h-8 rounded-md text-xs"
              onClick={() => handleFilter(option)}
            >
              {t(`status.${option}`)}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto px-6 py-4">
        {loading ? (
          <p className="text-body-sm text-muted">{t("loading")}</p>
        ) : rows.length === 0 ? (
          <div className="rounded-xl border border-hairline bg-surface-card px-6 py-12 text-center">
            <p className="text-body-sm text-muted">{t("empty.title")}</p>
            <p className="mt-1 text-caption text-muted-soft">
              {t("empty.description")}
            </p>
          </div>
        ) : (
          <>
            <p className="mb-3 text-caption text-muted-soft">
              {t("count", { count: total })}
            </p>
            <div className="overflow-hidden rounded-xl border border-hairline bg-surface-card">
              <Table>
                <TableHeader>
                  <TableRow className="border-hairline hover:bg-transparent">
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.order")}
                    </TableHead>
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.amount")}
                    </TableHead>
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.reason")}
                    </TableHead>
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.agent")}
                    </TableHead>
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.status")}
                    </TableHead>
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.actions")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row.id} className="border-hairline">
                      <TableCell>
                        <div>
                          <p className="font-mono text-body-sm font-medium text-ink">
                            {row.orderNumber}
                          </p>
                          <p className="text-caption text-muted-soft">
                            {formatDate(row.createdAt, locale)}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-body-sm font-medium text-ink">
                        {row.amount.toFixed(2)} {row.currency}
                      </TableCell>
                      <TableCell className="text-body-sm text-body">
                        <p>{t.has(`reasons.${row.reason}`) ? t(`reasons.${row.reason}`) : row.reason}</p>
                        {row.customerEmail ? (
                          <p className="text-caption text-muted">{row.customerEmail}</p>
                        ) : null}
                      </TableCell>
                      <TableCell className="text-body-sm text-body">{row.agentName}</TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "inline-flex rounded-full px-2 py-0.5 text-caption font-medium ring-1 ring-inset",
                            STATUS_PILLS[row.status],
                          )}
                        >
                          {t(`status.${row.status}`)}
                        </span>
                        {row.error ? (
                          <p className="mt-1 max-w-[220px] text-caption text-red-700">
                            {row.error}
                          </p>
                        ) : null}
                      </TableCell>
                      <TableCell>
                        {row.status === "PENDING" ? (
                          <div className="flex flex-wrap gap-1.5">
                            <Button
                              type="button"
                              size="sm"
                              className="h-7 rounded-md px-2 text-xs"
                              disabled={busyId === row.id}
                              onClick={() => handleDecision(row, true)}
                            >
                              {t("actions.approve")}
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-7 rounded-md px-2 text-xs"
                              disabled={busyId === row.id}
                              onClick={() => handleDecision(row, false)}
                            >
                              {t("actions.reject")}
                            </Button>
                          </div>
                        ) : (
                          <span className="text-caption text-muted-soft">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
