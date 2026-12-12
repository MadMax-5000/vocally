"use client";

import { useEffect, useState, useTransition } from "react";
import { Link } from "@/i18n/routing";
import { useRouter } from "@/i18n/routing";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import type { AgentDetailWithRelations } from "@/components/dashboard/agent-detail/agent-detail-types";
import { updateRefundActionSettings } from "@/lib/actions/agents";
import type { RefundMode } from "@/lib/deploy/refund-action";
import { cn } from "@/lib/utils";

import {
  ActionSheetEmpty,
  ActionSheetEnableRow,
  ActionSheetField,
  ActionSheetSection,
  ActionSheetShell,
  actionSheetInputClass,
} from "./ActionSheetShell";
import {
  buildRefundActionDraft,
  refundDraftsEqual,
  type RefundActionDraft,
} from "./refund-action-draft";

const MODES: RefundMode[] = ["request", "threshold", "auto"];

type RefundActionSheetProps = {
  agent: AgentDetailWithRelations;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function RefundActionSheet({ agent, open, onOpenChange }: RefundActionSheetProps) {
  const t = useTranslations("dashboard.actions");
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [savedDraft, setSavedDraft] = useState<RefundActionDraft>(() =>
    buildRefundActionDraft(agent),
  );
  const [draft, setDraft] = useState<RefundActionDraft>(() => buildRefundActionDraft(agent));

  useEffect(() => {
    if (!open) return;
    const next = buildRefundActionDraft(agent);
    setSavedDraft(next);
    setDraft(next);
  }, [agent, open]);

  const isDirty = !refundDraftsEqual(draft, savedDraft);

  function handleSave() {
    startTransition(async () => {
      const result = await updateRefundActionSettings(agent.id, {
        enabled: draft.enabled,
        mode: draft.mode,
        maxAmount: draft.maxAmount,
        dailyCap: draft.dailyCap,
        windowDays: draft.windowDays,
        notifyEmail: draft.notifyEmail,
      });
      if (!result.success) {
        toast.error(result.error ?? t("sheet.saveFailed"));
        return;
      }
      const next = buildRefundActionDraft(result.data);
      setSavedDraft(next);
      setDraft(next);
      router.refresh();
      toast.success(t("sheet.refunds.saved"));
      onOpenChange(false);
    });
  }

  function setNumber(key: "maxAmount" | "dailyCap" | "windowDays", raw: string) {
    const value = Number(raw);
    setDraft((d) => ({ ...d, [key]: Number.isFinite(value) ? value : 0 }));
  }

  return (
    <ActionSheetShell
      open={open}
      onOpenChange={onOpenChange}
      title={t("catalog.refunds.title")}
      description={t("sheet.refunds.description")}
      pending={pending}
      isDirty={isDirty}
      onSave={handleSave}
    >
      <ActionSheetEnableRow label={t("sheet.refunds.enable")}>
        <Switch
          id="refunds-enabled"
          checked={draft.enabled}
          onCheckedChange={(enabled) => setDraft((d) => ({ ...d, enabled }))}
        />
      </ActionSheetEnableRow>

      {draft.enabled ? (
        <>
          <ActionSheetSection
            title={t("sheet.refunds.mode")}
            description={t("sheet.refunds.modeDescription")}
          >
            <RadioGroup
              value={draft.mode}
              onValueChange={(mode) =>
                setDraft((d) => ({ ...d, mode: mode as RefundMode }))
              }
              className="flex flex-col gap-2"
            >
              {MODES.map((value) => (
                <label
                  key={value}
                  htmlFor={`refund-mode-${value}`}
                  className={cn(
                    "flex cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2 transition-colors",
                    draft.mode === value
                      ? "border-hairline-strong bg-surface-card"
                      : "border-hairline bg-surface-card hover:bg-canvas-soft",
                  )}
                >
                  <RadioGroupItem value={value} id={`refund-mode-${value}`} />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-body-sm text-ink">
                      {t(`sheet.refunds.mode${value.charAt(0).toUpperCase()}${value.slice(1)}`)}
                    </span>
                    <span className="text-caption text-muted-soft">
                      {t(
                        `sheet.refunds.mode${value.charAt(0).toUpperCase()}${value.slice(1)}Hint`,
                      )}
                    </span>
                  </span>
                </label>
              ))}
            </RadioGroup>
          </ActionSheetSection>

          <ActionSheetField
            label={t("sheet.refunds.maxAmount")}
            description={t("sheet.refunds.maxAmountDescription")}
          >
            <Input
              id="refunds-max-amount"
              type="number"
              min={1}
              value={String(draft.maxAmount)}
              onChange={(e) => setNumber("maxAmount", e.target.value)}
              className={actionSheetInputClass}
            />
          </ActionSheetField>

          <ActionSheetField label={t("sheet.refunds.dailyCap")}>
            <Input
              id="refunds-daily-cap"
              type="number"
              min={1}
              value={String(draft.dailyCap)}
              onChange={(e) => setNumber("dailyCap", e.target.value)}
              className={actionSheetInputClass}
            />
          </ActionSheetField>

          <ActionSheetField
            label={t("sheet.refunds.windowDays")}
            description={t("sheet.refunds.windowDaysDescription")}
          >
            <Input
              id="refunds-window-days"
              type="number"
              min={0}
              max={365}
              value={String(draft.windowDays)}
              onChange={(e) => setNumber("windowDays", e.target.value)}
              className={actionSheetInputClass}
            />
          </ActionSheetField>

          <ActionSheetField
            label={t("sheet.refunds.notifyEmail")}
            description={t("sheet.refunds.notifyEmailDescription")}
          >
            <Input
              id="refunds-notify"
              type="email"
              placeholder={t("emailPlaceholder")}
              value={draft.notifyEmail}
              onChange={(e) =>
                setDraft((d) => ({ ...d, notifyEmail: e.target.value }))
              }
              className={actionSheetInputClass}
            />
          </ActionSheetField>
        </>
      ) : (
        <ActionSheetEmpty>{t("sheet.refunds.disabledDescription")}</ActionSheetEmpty>
      )}

      <p className="text-caption text-muted-soft">
        <Link href="/dashboard/refunds" className="hover:text-ink">
          {t("sheet.refunds.queueLink")}
        </Link>
      </p>
    </ActionSheetShell>
  );
}
