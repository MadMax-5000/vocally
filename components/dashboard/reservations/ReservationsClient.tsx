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
  listReservations,
  updateReservationStatus,
  type ReservationRow,
  type ReservationStatus,
} from "@/lib/actions/reservations";
import { cn } from "@/lib/utils";

const STATUS_ORDER: ReservationStatus[] = [
  "PENDING",
  "CONFIRMED",
  "DECLINED",
  "CANCELLED",
  "EXPIRED",
];

const STATUS_PILLS: Record<ReservationStatus, string> = {
  PENDING: "bg-amber-50 text-amber-800 ring-amber-100",
  CONFIRMED: "bg-emerald-50 text-emerald-800 ring-emerald-100",
  DECLINED: "bg-red-50 text-red-700 ring-red-100",
  CANCELLED: "bg-surface-strong text-muted ring-hairline",
  EXPIRED: "bg-surface-strong text-muted-soft ring-hairline",
};

function formatDate(iso: string, locale: string): string {
  return new Date(iso).toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ReservationsClient({
  initialRows,
  initialTotal,
}: {
  initialRows: ReservationRow[];
  initialTotal: number;
}) {
  const t = useTranslations("dashboard.reservations");
  const locale = useLocale();
  const [rows, setRows] = React.useState(initialRows);
  const [total, setTotal] = React.useState(initialTotal);
  const [status, setStatus] = React.useState<ReservationStatus | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);

  const reload = React.useCallback(async (nextStatus: ReservationStatus | null) => {
    setLoading(true);
    const result = await listReservations({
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

  const handleStatusFilter = (next: ReservationStatus | null) => {
    setStatus(next);
    void reload(next);
  };

  const handleUpdate = async (row: ReservationRow, next: ReservationStatus) => {
    setUpdatingId(row.id);
    const result = await updateReservationStatus(row.id, next);
    setUpdatingId(null);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    setRows((current) =>
      current.map((item) =>
        item.id === row.id ? { ...item, status: next } : item,
      ),
    );
    toast.success(t("statusUpdated"));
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
            onClick={() => handleStatusFilter(null)}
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
              onClick={() => handleStatusFilter(option)}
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
                      {t("fields.reference")}
                    </TableHead>
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.guest")}
                    </TableHead>
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.stay")}
                    </TableHead>
                    <TableHead className="text-caption text-muted-soft">
                      {t("fields.guests")}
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
                            {row.reference}
                          </p>
                          <p className="text-caption text-muted-soft">
                            {formatDate(row.createdAt, locale)}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-body-sm font-medium text-ink">
                          {row.guestName}
                        </p>
                        <p className="text-caption text-muted">
                          {row.guestPhone ?? row.guestEmail ?? "—"}
                        </p>
                      </TableCell>
                      <TableCell className="text-body-sm text-body">
                        <p>
                          {formatDate(row.checkIn, locale)} →{" "}
                          {formatDate(row.checkOut, locale)}
                        </p>
                        <p className="text-caption text-muted">
                          {t("nights", { count: row.nights })}
                          {row.roomType ? ` · ${row.roomType}` : ""}
                        </p>
                      </TableCell>
                      <TableCell className="text-body-sm text-body">
                        {row.adults}
                        {row.children ? ` + ${row.children}` : ""}
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "inline-flex rounded-full px-2 py-0.5 text-caption font-medium ring-1 ring-inset",
                            STATUS_PILLS[row.status],
                          )}
                        >
                          {t(`status.${row.status}`)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1.5">
                          {row.status !== "CONFIRMED" ? (
                            <Button
                              type="button"
                              size="sm"
                              className="h-7 rounded-md px-2 text-xs"
                              disabled={updatingId === row.id}
                              onClick={() => handleUpdate(row, "CONFIRMED")}
                            >
                              {t("actions.confirm")}
                            </Button>
                          ) : null}
                          {row.status !== "DECLINED" && row.status !== "CANCELLED" ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="h-7 rounded-md px-2 text-xs"
                              disabled={updatingId === row.id}
                              onClick={() => handleUpdate(row, "DECLINED")}
                            >
                              {t("actions.decline")}
                            </Button>
                          ) : null}
                        </div>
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
