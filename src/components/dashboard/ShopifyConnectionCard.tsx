import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, ExternalLink, KeyRound, Link2, Loader2, RefreshCw, ShoppingBag, Unlink, XCircle } from "lucide-react";
import { shopifyService, type ShopifyStatus } from "../../services/api";
import ShopifyOwnAppForm, { ShopifyCopyRow } from "./ShopifyOwnAppForm";
import ShopifySettingsForm from "./ShopifySettingsForm";
import { useShopifyInstall } from "../../hooks/useShopifyInstall";
import { rememberOwnApp } from "../../utils/shopify";
import { t } from "../../i18n";

// ==========================================================
// Shopify connection through the merchant's own private app (Client ID + Secret, ShopifyOwnAppForm).
// It ends with an approval on Shopify, which sends the browser back here.
// ==========================================================

/** ?reason= of a failed attempt (ShopifyConnectException on the server) */
const FAILURE_REASONS = ["signature", "expired", "scope", "token"];

interface ShopifyConnectionCardProps {
  siteId: number | string;
  /** Current connection, owned by the parent; undefined = not loaded, so the card loads it. */
  status: ShopifyStatus | undefined;
  onStatusChange: (status: ShopifyStatus) => void;
}

const ShopifyConnectionCard: React.FC<ShopifyConnectionCardProps> = ({ siteId, status, onStatusChange }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { installingId, reconnect } = useShopifyInstall();
  const redirecting = installingId !== null;
  const connection = status?.data ?? null;

  const [loadError, setLoadError] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [banner, setBanner] = useState<{ type: "success" | "error"; text: string } | null>(null);
  /** Replacing the Client ID / Secret of a connected store */
  const [editingApp, setEditingApp] = useState(false);

  // Errors stay until the next action; the merchant may need them while fixing the app in another tab.
  useEffect(() => {
    if (banner?.type !== "success") return;
    const id = setTimeout(() => setBanner(null), 5000);
    return () => clearTimeout(id);
  }, [banner]);

  const load = useCallback(async () => {
    setLoadError(null);
    const res = await shopifyService.show(siteId);
    if (res.success && res.data) onStatusChange(res.data);
    else setLoadError(res.message || t("dashboard.shopify.loadFailed"));
  }, [siteId, onStatusChange]);

  const loaded = status !== undefined;
  useEffect(() => {
    if (!loaded) load();
  }, [loaded, load]);

  // Coming back from Shopify: /sites/{id}/dashboard?shopify=connected, or ?shopify=error&reason=…
  // The parameters are removed so the message doesn't return on every reload.
  const outcome = searchParams.get("shopify");
  const reason = searchParams.get("reason");
  useEffect(() => {
    if (!outcome) return;
    if (outcome === "connected") {
      rememberOwnApp(siteId, null);
      setBanner({ type: "success", text: t("dashboard.shopify.connectedBanner") });
    } else {
      const known = reason && FAILURE_REASONS.includes(reason) ? reason : "failed";
      setBanner({ type: "error", text: t(`dashboard.shopify.failure.${known}`) });
      // Already connected: these are fixed in the app details, so show them.
      setEditingApp(known === "signature" || known === "token" || known === "scope");
    }
    setSearchParams(
      (params) => {
        params.delete("shopify");
        params.delete("reason");
        return params;
      },
      { replace: true },
    );
  }, [outcome, reason, siteId, setSearchParams]);

  /** Approving the app again renews the same connection; "full" also picks up added product permissions. */
  const handleReconnect = async (access?: "full") => {
    // Connected through the former one-click app: there is nothing to renew, the merchant's own app replaces it.
    if (!connection?.own_app) {
      setEditingApp(true);
      return;
    }
    const error = await reconnect(siteId, access);
    if (error) setBanner({ type: "error", text: error });
  };

  const handleTest = async () => {
    setTesting(true);
    const res = await shopifyService.test(siteId);
    setTesting(false);
    const result = res.data?.data;
    if (res.success && result?.ok) setBanner({ type: "success", text: t("dashboard.shopify.testOk") });
    else setBanner({ type: "error", text: result?.message || res.message || t("dashboard.shopify.testBad") });
    // The answer from Shopify replaces the stored error; a failed request says nothing about the store.
    if (status && connection && result) {
      onStatusChange({ ...status, data: { ...connection, last_error: result.ok ? null : result.message } });
    }
  };

  const handleDisconnect = async () => {
    setDisconnecting(true);
    const res = await shopifyService.disconnect(siteId);
    setDisconnecting(false);
    setConfirmDisconnect(false);
    if (res.success) {
      if (status) onStatusChange({ ...status, data: null });
      setBanner({ type: "success", text: t("dashboard.shopify.disconnected") });
    } else {
      setBanner({ type: "error", text: res.message || t("dashboard.shopify.disconnectFailed") });
    }
  };

  return (
    <section className="rounded-[20px] border border-[#E4E5F0] bg-white shadow-sv overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-3 border-b border-[#E4E5F0]/60">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5E8E3E] text-white">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-[#0D0F23]">{t("dashboard.shopify.title")}</h2>
            <p className="text-xs text-[#9A9DB8] mt-0.5">{t("dashboard.shopify.subtitle")}</p>
          </div>
        </div>
        {connection && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#E0FAF2] px-2.5 py-1 text-xs font-bold text-[#0A7D5F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10C99A]" />
            {t("dashboard.shopify.connected")}
          </span>
        )}
      </div>

      <div className="px-5 sm:px-6 py-4">
        {banner && (
          <div
            role={banner.type === "success" ? "status" : "alert"}
            className={`mb-3 flex items-start gap-2 rounded-xl p-3 text-sm border ${
              banner.type === "success" ? "bg-[#EFEDFF] border-[#5B47FB]/30 text-[#4935E0]" : "bg-rose-50 border-rose-200 text-rose-600"
            }`}
          >
            {banner.type === "success" ? <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" /> : <XCircle className="h-4 w-4 shrink-0 mt-0.5" />}
            <span>{banner.text}</span>
          </div>
        )}

        {!status && !loadError ? (
          <div className="flex items-center gap-2 text-sm text-[#9A9DB8] py-3">
            <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />
            {t("dashboard.connection.checking")}
          </div>
        ) : !status ? (
          <div role="alert" className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 p-3 text-sm">
            <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span className="flex-1">{loadError}</span>
            <button type="button" onClick={load} className="shrink-0 font-bold underline underline-offset-2">
              {t("growth.gsc.retry")}
            </button>
          </div>
        ) : connection && editingApp ? (
          <ShopifyOwnAppForm
            siteId={siteId}
            values={status.own_app}
            connectedShop={connection.shop_domain}
            connectedAccess={connection.products_access ? "full" : "blog"}
            onCancel={() => setEditingApp(false)}
          />
        ) : connection ? (
          <div className="space-y-3">
            <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#9A9DB8]">{t("dashboard.shopify.store")}</dt>
                <dd className="font-medium text-[#0D0F23] break-all">{connection.shop_name || connection.shop_domain}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#9A9DB8]">{t("dashboard.shopify.storefront")}</dt>
                <dd dir="ltr" className="text-start">
                  <a href={connection.shop_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[#5B47FB] hover:underline break-all">
                    {connection.shop_url.replace(/^https?:\/\//, "")}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </dd>
              </div>
            </dl>
            {connection.last_error && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3">
                <p className="text-xs text-rose-600">{connection.last_error}</p>
                <button
                  type="button"
                  onClick={() => handleReconnect()}
                  disabled={redirecting}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#5B47FB] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#4935E0] disabled:opacity-60"
                >
                  {redirecting ? <Loader2 className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" /> : <Link2 className="h-3.5 w-3.5" />}
                  {redirecting ? t("dashboard.shopify.redirecting") : t("dashboard.shopify.connect")}
                </button>
              </div>
            )}
            {connection.products_access ? (
              <p className="text-xs leading-relaxed text-[#5A5F80]">{t("dashboard.shopify.connectedHelp")}</p>
            ) : (
              <details className="rounded-[14px] border border-[#E4E5F0] px-4 py-3">
                <summary className="cursor-pointer text-xs font-bold text-[#0D0F23]">{t("dashboard.shopify.blogOnly.title")}</summary>
                <p className="mt-2 text-xs leading-relaxed text-[#5A5F80]">{t("dashboard.shopify.blogOnly.body")}</p>
                <div className="mt-2">
                  <ShopifyCopyRow label={t("dashboard.shopify.own.scopes")} value={status.own_app.scopes.full} />
                </div>
                <button
                  type="button"
                  onClick={() => handleReconnect("full")}
                  disabled={redirecting}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#5B47FB] px-4 py-2 text-xs font-bold text-white hover:bg-[#4733E6] disabled:opacity-60"
                >
                  {redirecting ? <Loader2 className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" /> : <Link2 className="h-3.5 w-3.5" />}
                  {redirecting ? t("dashboard.shopify.redirecting") : t("dashboard.shopify.blogOnly.action")}
                </button>
              </details>
            )}

            <ShopifySettingsForm
              key={connection.id}
              siteId={siteId}
              connection={connection}
              onSaved={(saved) => {
                onStatusChange({ ...status, data: saved });
                setBanner({ type: "success", text: t("dashboard.shopify.settings.saved") });
              }}
            />

            {confirmDisconnect ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
                <p className="text-sm font-bold text-rose-700">{t("dashboard.shopify.confirmTitle")}</p>
                <p className="mt-1 text-xs text-rose-700/80">{t("dashboard.shopify.confirmBody")}</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={handleDisconnect} disabled={disconnecting} className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 disabled:opacity-60">
                    {disconnecting ? t("dashboard.shopify.disconnecting") : t("dashboard.shopify.disconnect")}
                  </button>
                  <button type="button" onClick={() => setConfirmDisconnect(false)} className="rounded-lg border border-[#E4E5F0] bg-white px-3 py-1.5 text-xs font-bold text-[#3B3F5C]">
                    {t("dashboard.shopify.cancel")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={handleTest} disabled={testing} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E5F0] px-3 py-1.5 text-xs font-bold text-[#3B3F5C] hover:bg-[#F6F6FB] disabled:opacity-60">
                  {testing ? <Loader2 className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" /> : <RefreshCw className="h-3.5 w-3.5" />}
                  {t("dashboard.shopify.test")}
                </button>
                <button type="button" onClick={() => setEditingApp(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E5F0] px-3 py-1.5 text-xs font-bold text-[#3B3F5C] hover:bg-[#F6F6FB]">
                  <KeyRound className="h-3.5 w-3.5" />
                  {t("dashboard.shopify.own.edit")}
                </button>
                <button type="button" onClick={() => setConfirmDisconnect(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50">
                  <Unlink className="h-3.5 w-3.5" />
                  {t("dashboard.shopify.disconnect")}
                </button>
              </div>
            )}
          </div>
        ) : (
          <ShopifyOwnAppForm siteId={siteId} values={status.own_app} />
        )}
      </div>
    </section>
  );
};

export default ShopifyConnectionCard;
