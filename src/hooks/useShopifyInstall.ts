import { useCallback, useEffect, useState } from "react";
import { shopifyService, type ShopifyAccess } from "../services/api";
import type { ApiResponse } from "../types";
import { t } from "../i18n";

/** Starts Shopify's approval step: asks the backend for the consent URL and sends the browser there. */
export const useShopifyInstall = () => {
  /** The site being connected; stays set while the browser is leaving for Shopify. */
  const [installingId, setInstallingId] = useState<number | string | null>(null);

  // The browser's Back button can restore this page exactly as it was left, with the button still busy.
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) setInstallingId(null);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const open = useCallback(async (siteId: number | string, start: () => Promise<ApiResponse<{ authorize_url: string }>>): Promise<string | null> => {
    setInstallingId(siteId);
    const res = await start();
    if (res.success && res.data?.authorize_url) {
      window.location.assign(res.data.authorize_url);
      return null;
    }
    setInstallingId(null);
    return res.message || t("dashboard.shopify.installFailed");
  }, []);

  // Each resolves to an error message, or null when the browser is on its way to Shopify.

  /** The merchant's own app from dev.shopify.com */
  const install = useCallback(
    (siteId: number | string, body: Parameters<typeof shopifyService.install>[1]) => open(siteId, () => shopifyService.install(siteId, body)),
    [open],
  );

  /** The app that is already connected */
  const reconnect = useCallback(
    (siteId: number | string, access?: ShopifyAccess) => open(siteId, () => shopifyService.reconnect(siteId, access)),
    [open],
  );

  return { installingId, install, reconnect };
};
