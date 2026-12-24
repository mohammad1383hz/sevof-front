// src/pages/ShopifyConnectPage.tsx
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Loader2, ShoppingBag } from "lucide-react";
import { useAllSites } from "../hooks/useAllSites";
import { useShopifyInstall } from "../hooks/useShopifyInstall";
import { normalizeShop, rememberPendingShop } from "../utils/shopify";
import type { Site } from "../types";
import { t } from "../i18n";

/**
 * Landing page for installs that start in Shopify (App Store / admin):
 * the backend sends the merchant here with ?shop=…; they pick which Sevof site the store belongs to.
 */
const ShopifyConnectPage: React.FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const linkedShop = normalizeShop(params.get("shop"));
  const [typedShop, setTypedShop] = useState("");
  const { sites, failed, reload } = useAllSites();
  const { installingId, install } = useShopifyInstall();
  // Set by the backend when the Shopify OAuth callback fails, so the merchant can retry here.
  const [error, setError] = useState<string | null>(params.get("error"));

  useEffect(() => {
    rememberPendingShop(null);
  }, []);

  const connect = async (site: Site) => {
    const shop = linkedShop ?? normalizeShop(typedShop);
    if (!shop) {
      setError(t("dashboard.shopify.invalidShop"));
      return;
    }
    setError(null);
    setError(await install(site.id, shop));
  };

  return (
    <div className="min-h-screen bg-[#F6F6FB] flex items-center justify-center px-4 py-10">
      <main className="w-full max-w-md rounded-2xl border border-[#E4E5F0] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5E8E3E] text-white">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h1 className="text-base font-bold text-[#0D0F23]">{t("dashboard.shopify.pickTitle")}</h1>
            {linkedShop && <p dir="ltr" className="truncate text-start text-xs text-[#9A9DB8]">{linkedShop}</p>}
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#5A5F80]">{t("dashboard.shopify.pickBody")}</p>

        {/* The link had no usable store address: ask for it, otherwise no site could be chosen. */}
        {!linkedShop && (
          <div className="mt-4">
            <label htmlFor="shopify-connect-shop" className="mb-1.5 block text-xs font-medium text-[#0D0F23]">
              {t("dashboard.shopify.shopLabel")}
            </label>
            <input
              id="shopify-connect-shop"
              dir="ltr"
              type="text"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              value={typedShop}
              onChange={(e) => {
                setTypedShop(e.target.value);
                setError(null);
              }}
              placeholder="your-store.myshopify.com"
              aria-describedby="shopify-connect-shop-hint"
              className="w-full rounded-lg border border-[#E4E5F0] bg-white px-3 py-2 text-left text-sm text-[#0D0F23] placeholder:text-[#9A9DB8] focus:border-[#5B47FB] focus:outline-none focus:ring-2 focus:ring-[#5B47FB]/30"
            />
            <p id="shopify-connect-shop-hint" className="mt-1 text-xs text-[#9A9DB8]">{t("dashboard.shopify.shopHint")}</p>
          </div>
        )}

        {error && <p role="alert" className="mt-3 rounded-lg bg-rose-50 p-2.5 text-xs text-rose-600">{error}</p>}

        {failed ? (
          <div role="alert" className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-rose-50 p-2.5 text-xs text-rose-600">
            <span>{t("common.errors.generic")}</span>
            <button type="button" onClick={reload} className="shrink-0 font-bold underline underline-offset-2">
              {t("growth.gsc.retry")}
            </button>
          </div>
        ) : sites === null ? (
          <div role="status" className="mt-4 flex items-center gap-2 text-sm text-[#9A9DB8]">
            <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />
            {t("common.status.loading")}
          </div>
        ) : sites.length === 0 ? (
          <div className="mt-4 space-y-3">
            <p className="text-sm text-[#3B3F5C]">{t("dashboard.shopify.noSites")}</p>
            <button type="button" onClick={() => navigate("/dashboard")} className="rounded-lg bg-[#5B47FB] px-4 py-2 text-sm font-bold text-white hover:bg-[#4935E0]">
              {t("dashboard.shopify.addSite")}
            </button>
          </div>
        ) : (
          <ul className="mt-4 max-h-[50vh] space-y-2 overflow-y-auto">
            {sites.map((site) => (
              <li key={site.id}>
                <button
                  type="button"
                  disabled={installingId !== null}
                  onClick={() => connect(site)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#E4E5F0] px-4 py-3 text-start hover:border-[#5B47FB] hover:bg-[#EFEDFF]/40 disabled:opacity-60"
                >
                  <span dir="ltr" className="truncate text-sm font-medium text-[#0D0F23]">{site.domain}</span>
                  {installingId === site.id ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#5B47FB] motion-reduce:animate-none" />
                  ) : (
                    <span className="shrink-0 text-xs font-bold text-[#5B47FB]">{t("dashboard.shopify.connect")}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
};

export default ShopifyConnectPage;
