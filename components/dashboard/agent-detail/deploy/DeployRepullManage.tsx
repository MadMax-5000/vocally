"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { toast } from "sonner";

import { AppIcon } from "@/components/ui/app-icon";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  disconnectRepullAccount,
  refreshRepullSettings,
  startRepullConnect,
  updateRepullSettings,
  type RepullSettings,
} from "@/lib/actions/repull";
import type { RepullAccountView } from "@/lib/repull/connect";
import { ArrowLeftIcon } from "@/lib/icons/app-icons";
import { Link } from "@/i18n/routing";

import type { AgentDetailWithRelations } from "../agent-detail-types";

export type RepullDeployChannel = "airbnb" | "booking-com";

type Props = {
  agent: AgentDetailWithRelations;
  initialSettings: RepullSettings;
  /** Which deployment card opened this screen. */
  channel: RepullDeployChannel;
};

function statusTone(status: string): string {
  if (status === "active") {
    return "bg-emerald-50 text-emerald-700";
  }
  if (status === "disconnected" || status === "inactive") {
    return "bg-canvas-soft text-muted";
  }
  return "bg-amber-50 text-amber-800";
}

export function DeployRepullManage({ agent, initialSettings, channel }: Props) {
  const t = useTranslations("dashboard.deploy.channels.repull");
  const tCommon = useTranslations("dashboard.deploy.common");
  const locale = useLocale();
  const router = useRouter();

  const [settings, setSettings] = useState(initialSettings);
  const [escalationEmail, setEscalationEmail] = useState(
    initialSettings.escalationEmail ?? "",
  );
  const [connectPending, startConnect] = useTransition();
  const [updatePending, startUpdate] = useTransition();
  const [refreshPending, startRefresh] = useTransition();
  const [disconnectingId, setDisconnectingId] = useState<string | null>(null);

  const isAirbnb = channel === "airbnb";
  const scope = isAirbnb ? "airbnb" : "booking";

  const pageTitle = isAirbnb ? t("airbnbTitle") : t("bookingTitle");
  const pageSubtitle = isAirbnb ? t("airbnbSubtitle") : t("bookingSubtitle");
  const pageIconSrc = isAirbnb ? "/svg/airbnb.svg" : "/svg/booking-com.svg";
  const connectLabel = isAirbnb ? t("airbnbConnect") : t("bookingConnect");
  const connectDescription = isAirbnb
    ? t("airbnbConnectDescription")
    : t("bookingConnectDescription");

  const channelAccounts = settings.accounts.filter((account) =>
    isAirbnb ? account.provider === "airbnb" : account.provider !== "airbnb",
  );

  useEffect(() => {
    setEscalationEmail(settings.escalationEmail ?? "");
  }, [settings.escalationEmail]);

  useEffect(() => {
    const result = new URLSearchParams(window.location.search).get("repull");
    if (result === "connected") toast.success(t("connectedToast"));
    if (result === "cancelled") toast.message(t("cancelledToast"));
    if (result === "expired") toast.error(t("expiredToast"));
    if (result === "error") toast.error(t("errorToast"));
  }, [t]);

  function handleConnect() {
    startConnect(async () => {
      const result = await startRepullConnect(agent.id, {
        scope,
        locale: locale === "ar" ? undefined : locale,
      });
      if (!result.success) {
        toast.error(result.error || t("connectFailed"));
        return;
      }
      window.location.assign(result.data.url);
    });
  }

  function handleAutoReply(next: boolean) {
    const previous = settings;
    setSettings({ ...settings, autoReplyEnabled: next });

    startUpdate(async () => {
      const result = await updateRepullSettings(agent.id, {
        autoReplyEnabled: next,
      });
      if (!result.success) {
        setSettings(previous);
        toast.error(result.error);
        return;
      }
      setSettings(result.data);
      toast.success(t("saved"));
      router.refresh();
    });
  }

  function handleSaveSettings() {
    startUpdate(async () => {
      const result = await updateRepullSettings(agent.id, { escalationEmail });
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      setSettings(result.data);
      toast.success(t("saved"));
      router.refresh();
    });
  }

  function handleRefresh() {
    startRefresh(async () => {
      const result = await refreshRepullSettings(agent.id);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      setSettings(result.data);
      toast.success(t("refreshed"));
      router.refresh();
    });
  }

  function handleDisconnect(account: RepullAccountView) {
    setDisconnectingId(account.id);
    startConnect(async () => {
      const result = await disconnectRepullAccount(agent.id, account.id);
      setDisconnectingId(null);
      if (!result.success) {
        toast.error(result.error || t("couldNotDisconnect"));
        return;
      }
      setSettings(result.data);
      toast.success(t("disconnected"));
      router.refresh();
    });
  }

  function formatDate(value: string): string {
    return new Date(value).toLocaleDateString(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <div className="-mx-4 -my-3 flex h-[calc(100dvh-3rem)] min-h-0 overflow-hidden bg-surface-card">
      <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
        <div className="flex min-h-0 flex-col overflow-hidden border-r border-hairline bg-surface-card">
          <div className="shrink-0 border-b border-hairline px-4 pb-4 pt-4">
            <Link
              href={`/dashboard/agents/${agent.id}?tab=deploy`}
              className="mb-4 inline-flex items-center gap-1.5 text-body-sm text-muted transition-colors hover:text-ink"
            >
              <AppIcon icon={ArrowLeftIcon} className="size-3.5" />
              {tCommon("backToDeploy")}
            </Link>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <Image
                  src={pageIconSrc}
                  alt=""
                  width={36}
                  height={36}
                  className="mt-0.5 size-9 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-title-sm font-medium text-ink">{pageTitle}</p>
                  <p className="mt-0.5 text-caption text-muted">{pageSubtitle}</p>
                  <p className="mt-1 text-caption text-muted-soft">
                    {t("poweredByRepull")}
                  </p>
                </div>
              </div>
              {channelAccounts.length > 0 ? (
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-caption text-muted">
                    {settings.autoReplyEnabled ? t("on") : t("off")}
                  </span>
                  <Switch
                    checked={settings.autoReplyEnabled}
                    disabled={updatePending}
                    onCheckedChange={handleAutoReply}
                    aria-label={t("autoReplies")}
                  />
                </div>
              ) : null}
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
            {channelAccounts.length === 0 ? (
              <div className="flex flex-col gap-4">
                <p className="text-body-sm text-muted">{connectDescription}</p>

                <div className="rounded-xl border border-hairline bg-canvas-soft/40 p-4">
                  <p className="text-body-sm font-medium text-ink">
                    {t("howItWorksTitle")}
                  </p>
                  <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-4 text-caption text-muted">
                    <li>{t("howItWorksStep1")}</li>
                    <li>{t("howItWorksStep2")}</li>
                    <li>{t("howItWorksStep3")}</li>
                  </ol>
                </div>

                <Button
                  type="button"
                  className="btn-primary h-10 rounded-md px-4"
                  disabled={connectPending}
                  onClick={handleConnect}
                >
                  {connectPending ? t("connecting") : connectLabel}
                </Button>

                <p className="text-caption text-muted">{t("securityNote")}</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {channelAccounts.map((account) => (
                  <section
                    key={account.id}
                    className="rounded-xl border border-hairline bg-canvas-soft/40 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-caption text-muted">
                          {isAirbnb ? t("airbnbHost") : t("bookingProperty")}
                        </p>
                        <p className="mt-0.5 truncate text-body-sm text-ink">
                          {account.displayName ?? account.externalAccountId}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                          {account.externalAccountId}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${statusTone(account.status)}`}
                      >
                        {t(`status.${account.status}`)}
                      </span>
                    </div>

                    <dl className="mt-3 grid gap-2 text-caption">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t("agent")}</dt>
                        <dd className="truncate text-ink">{agent.name}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t("accessType")}</dt>
                        <dd className="text-ink">
                          {account.accessType
                            ? t(`access.${account.accessType}`)
                            : t("access.unknown")}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t("connected")}</dt>
                        <dd className="text-ink">
                          {t("connectedAt", { date: formatDate(account.connectedAt) })}
                        </dd>
                      </div>
                    </dl>

                    {account.actionMessage ? (
                      <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2">
                        <p className="text-caption font-medium text-amber-800">
                          {t("needsAttention")}
                        </p>
                        <p className="mt-0.5 text-caption text-amber-700">
                          {account.actionMessage}
                        </p>
                        {account.fixUrl ? (
                          <a
                            href={account.fixUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-block text-caption font-medium text-amber-900 underline underline-offset-4"
                          >
                            {t("fix")}
                          </a>
                        ) : null}
                      </div>
                    ) : null}

                    <div className="mt-3 flex justify-end">
                      <Button
                        type="button"
                        variant="outline"
                        className="h-8 rounded-md border-red-200 px-2.5 text-caption text-red-600 hover:text-red-700"
                        disabled={disconnectingId === account.id}
                        onClick={() => handleDisconnect(account)}
                      >
                        {disconnectingId === account.id
                          ? t("disconnecting")
                          : t("disconnect")}
                      </Button>
                    </div>
                  </section>
                ))}

                <Button
                  type="button"
                  className="btn-primary h-10 rounded-md px-4"
                  disabled={connectPending}
                  onClick={handleConnect}
                >
                  {connectPending ? t("connecting") : t("addAnother")}
                </Button>

                <div className="flex items-center justify-between gap-3">
                  <p className="text-caption text-muted">
                    {settings.webhookConfigured
                      ? t("webhookReady")
                      : t("webhookPending")}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-8 shrink-0 rounded-md px-2.5 text-caption"
                    disabled={refreshPending}
                    onClick={handleRefresh}
                  >
                    {refreshPending ? t("refreshing") : t("refresh")}
                  </Button>
                </div>

                <section className="rounded-xl border border-hairline bg-surface-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-body-sm font-medium text-ink">
                        {t("autoReplies")}
                      </p>
                      <p className="mt-1 text-caption text-muted">
                        {t("autoRepliesDescription")}
                      </p>
                    </div>
                    <Switch
                      checked={settings.autoReplyEnabled}
                      disabled={updatePending}
                      onCheckedChange={handleAutoReply}
                      aria-label={t("autoReplies")}
                    />
                  </div>
                </section>

                <section className="rounded-xl border border-hairline bg-surface-card p-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-body-sm font-medium text-ink">
                      {t("escalationEmail")}
                    </span>
                    <input
                      value={escalationEmail}
                      onChange={(event) => setEscalationEmail(event.target.value)}
                      type="email"
                      placeholder={t("escalationEmailPlaceholder")}
                      className="h-10 w-full rounded-md border border-hairline-strong bg-surface-card px-3 text-body-sm text-ink outline-none transition-colors focus:border-ink"
                    />
                    <span className="text-caption text-muted">
                      {t("escalationEmailDescription")}
                    </span>
                  </label>
                  <div className="mt-3 flex justify-end">
                    <Button
                      type="button"
                      className="btn-primary h-9 rounded-md px-4"
                      disabled={updatePending}
                      onClick={handleSaveSettings}
                    >
                      {updatePending ? t("saving") : t("save")}
                    </Button>
                  </div>
                </section>

                <p className="border-t border-hairline pt-4 text-caption text-muted">
                  {t("threadNote")}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex min-h-0 flex-col overflow-hidden bg-canvas-soft/40">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-hairline px-5 py-4">
            <div>
              <p className="text-title-sm font-medium text-ink">{t("previewTitle")}</p>
              <p className="mt-0.5 text-caption text-muted">
                {t("previewDescription")}
              </p>
            </div>
            <span className="rounded-full bg-surface-card px-2.5 py-1 text-[11px] font-medium text-muted ring-1 ring-hairline">
              {t("previewOnly")}
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5">
            <div className="rounded-xl border border-hairline bg-surface-card">
              <div className="flex items-center gap-3 border-b border-hairline px-4 py-3">
                <div className="flex size-8 items-center justify-center rounded-full bg-canvas-soft text-caption font-medium text-ink">
                  {agent.name.slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-body-sm font-medium text-ink">
                    {pageTitle}
                  </p>
                  <p className="text-caption text-muted">{t("previewThread")}</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 p-4">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-canvas-soft px-3.5 py-2.5 text-body-sm text-ink">
                  {t("sampleGuest")}
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-body-sm text-on-primary">
                  {t("sampleAgent")}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface-card p-4">
              <p className="text-body-sm font-medium text-ink">
                {t("nativeTitle")}
              </p>
              <p className="mt-1 text-caption text-muted">{t("nativeDescription")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {settings.supportedChannels.map((supported) => (
                  <span
                    key={supported.id}
                    className="rounded-full border border-hairline bg-canvas-soft px-2.5 py-1 text-[11px] font-medium text-ink"
                  >
                    {supported.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface-card p-4">
              <p className="text-body-sm font-medium text-ink">
                {t("requirementsTitle")}
              </p>
              <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-4 text-caption text-muted">
                <li>{t("requirementsAirbnb")}</li>
                <li>{t("requirementsBooking")}</li>
                <li>{t("requirementsPms")}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
