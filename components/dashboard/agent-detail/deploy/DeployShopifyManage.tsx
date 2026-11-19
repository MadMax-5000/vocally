"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { toast } from "sonner";

import { AppIcon } from "@/components/ui/app-icon";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  disconnectShopify,
  startShopifyConnect,
  updateShopifySettings,
  type ShopifySettings,
} from "@/lib/actions/shopify";
import { ArrowLeftIcon } from "@/lib/icons/app-icons";
import { Link } from "@/i18n/routing";

import type { AgentDetailWithRelations } from "../agent-detail-types";

type Props = {
  agent: AgentDetailWithRelations;
  initialSettings: ShopifySettings;
};

export function DeployShopifyManage({ agent, initialSettings }: Props) {
  const t = useTranslations("dashboard.deploy.channels.shopify");
  const tCommon = useTranslations("dashboard.deploy.common");
  const locale = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [settings, setSettings] = useState(initialSettings);
  const [shopDomain, setShopDomain] = useState("");
  const [connectPending, startConnect] = useTransition();
  const [updatePending, startUpdate] = useTransition();
  const [disconnectPending, startDisconnect] = useTransition();

  const connected = settings.connected;

  useEffect(() => {
    const status = searchParams.get("shopify");
    if (!status) return;
    if (status === "connected") toast.success(t("connectedToast"));
    else if (status === "cancelled") toast.message(t("cancelledToast"));
    else if (status === "error") toast.error(t("errorToast"));
    // Only react to the query string once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleConnect(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startConnect(async () => {
      const result = await startShopifyConnect(agent.id, { shopDomain });
      if (!result.success) {
        toast.error(result.error || t("connectFailed"));
        return;
      }
      window.location.href = result.data.authorizeUrl;
    });
  }

  function handleToggle(
    key: "autoReplyEnabled" | "productsEnabled" | "ordersEnabled",
    next: boolean,
  ) {
    const previous = settings;
    setSettings({ ...settings, [key]: next });

    startUpdate(async () => {
      const result = await updateShopifySettings(agent.id, { [key]: next });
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

  function handleRefreshPolicies() {
    startUpdate(async () => {
      const result = await updateShopifySettings(agent.id, { refreshPolicies: true });
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      setSettings(result.data);
      toast.success(t("policiesRefreshed"));
      router.refresh();
    });
  }

  function handleDisconnect() {
    startDisconnect(async () => {
      const result = await disconnectShopify(agent.id);
      if (!result.success) {
        toast.error(result.error || t("couldNotDisconnect"));
        return;
      }
      setSettings({
        ...settings,
        connected: false,
        shopDomain: null,
        shopName: null,
        primaryDomain: null,
        planName: null,
        currencyCode: null,
        countryCode: null,
        scopes: [],
        policyCachedAt: null,
        widgetLastSeenAt: null,
        installedAt: null,
        uninstalledAt: new Date().toISOString(),
        lastError: null,
        lastErrorAt: null,
        themeActivationUrl: null,
      });
      setShopDomain("");
      toast.success(t("disconnected"));
      router.refresh();
    });
  }

  const installedDate = settings.installedAt
    ? new Date(settings.installedAt).toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  const policiesDate = settings.policyCachedAt
    ? new Date(settings.policyCachedAt).toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  const embedLive = Boolean(settings.widgetLastSeenAt);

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
                  src="/svg/shopify.svg"
                  alt=""
                  width={36}
                  height={36}
                  className="mt-0.5 size-9 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-title-sm font-medium text-ink">{t("title")}</p>
                  <p className="mt-0.5 text-caption text-muted">{t("subtitle")}</p>
                  <p className="mt-1 text-caption text-muted-soft">
                    {t("poweredByShopify")}
                  </p>
                </div>
              </div>
              {connected ? (
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-caption text-muted">
                    {settings.autoReplyEnabled ? t("on") : t("off")}
                  </span>
                  <Switch
                    checked={settings.autoReplyEnabled}
                    disabled={updatePending}
                    onCheckedChange={(next) => handleToggle("autoReplyEnabled", next)}
                    aria-label={t("autoReplies")}
                  />
                </div>
              ) : null}
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
            {!connected ? (
              <form onSubmit={handleConnect} className="flex flex-col gap-4">
                <p className="text-body-sm text-muted">{t("connectDescription")}</p>

                {!settings.configured ? (
                  <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2">
                    <p className="text-caption font-medium text-amber-800">
                      {t("notConfiguredTitle")}
                    </p>
                    <p className="mt-0.5 text-caption text-amber-700">
                      {t("notConfiguredDescription")}
                    </p>
                  </div>
                ) : null}

                <label className="flex flex-col gap-1.5">
                  <span className="text-caption font-medium text-ink">
                    {t("shopDomain")}
                  </span>
                  <input
                    value={shopDomain}
                    onChange={(event) => setShopDomain(event.target.value)}
                    autoComplete="off"
                    spellCheck={false}
                    required
                    placeholder={t("shopDomainPlaceholder")}
                    className="h-10 w-full rounded-md border border-hairline-strong bg-surface-card px-3 text-body-sm text-ink outline-none transition-colors focus:border-ink"
                  />
                  <span className="text-caption text-muted">{t("shopDomainHint")}</span>
                </label>

                <Button
                  type="submit"
                  className="btn-primary h-10 rounded-md px-4"
                  disabled={connectPending || !settings.configured}
                >
                  {connectPending ? t("connecting") : t("connect")}
                </Button>

                <p className="text-caption text-muted">{t("securityNote")}</p>
              </form>
            ) : (
              <div className="flex flex-col gap-4">
                {settings.lastError ? (
                  <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2">
                    <p className="text-caption font-medium text-amber-800">
                      {t("lastError")}
                    </p>
                    <p className="mt-0.5 text-caption text-amber-700">{settings.lastError}</p>
                  </div>
                ) : null}

                <section className="rounded-xl border border-hairline bg-canvas-soft/40 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-caption text-muted">{t("shopDomain")}</p>
                      <p className="mt-0.5 truncate text-body-sm text-ink">
                        {settings.primaryDomain || settings.shopDomain}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                        {settings.shopDomain}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                      {tCommon("connected")}
                    </span>
                  </div>
                  <dl className="mt-3 grid gap-2 text-caption">
                    {settings.shopName ? (
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t("storeName")}</dt>
                        <dd className="truncate text-ink">{settings.shopName}</dd>
                      </div>
                    ) : null}
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-muted">{t("agent")}</dt>
                      <dd className="truncate text-ink">{agent.name}</dd>
                    </div>
                    {settings.planName ? (
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t("plan")}</dt>
                        <dd className="text-ink">{settings.planName}</dd>
                      </div>
                    ) : null}
                    {settings.currencyCode ? (
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t("currency")}</dt>
                        <dd className="text-ink">{settings.currencyCode}</dd>
                      </div>
                    ) : null}
                    {installedDate ? (
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted">{t("connected")}</dt>
                        <dd className="text-ink">{t("connectedAt", { date: installedDate })}</dd>
                      </div>
                    ) : null}
                  </dl>
                </section>

                <section className="rounded-xl border border-hairline bg-surface-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-body-sm font-medium text-ink">
                        {t("storefrontChat")}
                      </p>
                      <p className="mt-1 text-caption text-muted">
                        {t("storefrontChatDescription")}
                      </p>
                    </div>
                    <span
                      className={
                        embedLive
                          ? "shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700"
                          : "shrink-0 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700"
                      }
                    >
                      {embedLive ? t("embedLive") : t("embedPending")}
                    </span>
                  </div>

                  <p className="mt-3 text-caption text-muted">
                    {embedLive ? t("embedLiveDescription") : t("embedPendingDescription")}
                  </p>

                  {settings.themeActivationUrl ? (
                    <a
                      href={settings.themeActivationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex"
                    >
                      <Button
                        type="button"
                        className="btn-primary h-9 rounded-md px-4"
                      >
                        {t("activateInTheme")}
                      </Button>
                    </a>
                  ) : null}

                  <p className="mt-3 text-caption text-muted-soft">
                    {t("embedCaveat")}
                  </p>
                </section>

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
                      onCheckedChange={(next) => handleToggle("autoReplyEnabled", next)}
                      aria-label={t("autoReplies")}
                    />
                  </div>
                </section>

                <section className="rounded-xl border border-hairline bg-surface-card p-4">
                  <p className="text-body-sm font-medium text-ink">{t("capabilities")}</p>
                  <p className="mt-1 text-caption text-muted">
                    {t("capabilitiesDescription")}
                  </p>

                  <div className="mt-3 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-caption font-medium text-ink">
                          {t("products")}
                        </p>
                        <p className="mt-0.5 text-caption text-muted">
                          {t("productsDescription")}
                        </p>
                      </div>
                      <Switch
                        checked={settings.productsEnabled}
                        disabled={updatePending}
                        onCheckedChange={(next) => handleToggle("productsEnabled", next)}
                        aria-label={t("products")}
                      />
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-caption font-medium text-ink">{t("orders")}</p>
                        <p className="mt-0.5 text-caption text-muted">
                          {t("ordersDescription")}
                        </p>
                      </div>
                      <Switch
                        checked={settings.ordersEnabled}
                        disabled={updatePending}
                        onCheckedChange={(next) => handleToggle("ordersEnabled", next)}
                        aria-label={t("orders")}
                      />
                    </div>
                  </div>
                </section>

                <section className="rounded-xl border border-hairline bg-surface-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-body-sm font-medium text-ink">{t("policies")}</p>
                      <p className="mt-1 text-caption text-muted">
                        {policiesDate
                          ? t("policiesCachedAt", { date: policiesDate })
                          : t("policiesEmpty")}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-8 shrink-0 rounded-md px-2.5 text-caption"
                      disabled={updatePending}
                      onClick={handleRefreshPolicies}
                    >
                      {updatePending ? t("refreshing") : t("refresh")}
                    </Button>
                  </div>
                </section>

                <div className="flex items-center justify-between gap-3 border-t border-hairline pt-4">
                  <a
                    href="https://shopify.dev/docs/apps"
                    target="_blank"
                    rel="noreferrer"
                    className="text-caption text-muted underline-offset-4 hover:text-ink hover:underline"
                  >
                    {t("docs")}
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-9 rounded-md border-red-200 px-4 text-red-600 hover:text-red-700"
                    disabled={disconnectPending}
                    onClick={handleDisconnect}
                  >
                    {disconnectPending ? t("disconnecting") : tCommon("disconnect")}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex min-h-0 flex-col overflow-hidden bg-canvas-soft/40">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-hairline px-5 py-4">
            <div>
              <p className="text-title-sm font-medium text-ink">{t("previewTitle")}</p>
              <p className="mt-0.5 text-caption text-muted">{t("previewDescription")}</p>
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
                    {t("previewTitle")}
                  </p>
                  <p className="text-caption text-muted">
                    {settings.shopName || settings.shopDomain || t("title")}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3 p-4">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-canvas-soft px-3.5 py-2.5 text-body-sm text-ink">
                  {t("sampleShopper")}
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-body-sm text-on-primary">
                  {t("sampleAgent")}
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-canvas-soft px-3.5 py-2.5 text-body-sm text-ink">
                  {t("sampleShopperFollowUp")}
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-body-sm text-on-primary">
                  {t("sampleAgentFollowUp")}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface-card p-4">
              <p className="text-body-sm font-medium text-ink">{t("capabilities")}</p>
              <ul className="mt-2 flex flex-col gap-1.5 text-caption text-muted">
                <li>· {t("capabilityProducts")}</li>
                <li>· {t("capabilityOrders")}</li>
                <li>· {t("capabilityPolicies")}</li>
                <li>· {t("capabilityHandoff")}</li>
              </ul>
            </div>

            <div className="rounded-xl border border-hairline bg-surface-card p-4">
              <p className="text-body-sm font-medium text-ink">{t("limitsTitle")}</p>
              <p className="mt-2 text-caption text-muted">{t("limitsInbox")}</p>
              <p className="mt-1.5 text-caption text-muted">{t("limitsCheckout")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
