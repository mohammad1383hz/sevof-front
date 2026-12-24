import { useCallback, useEffect, useState } from "react";
import { shopifyService } from "../services/api";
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

  /** Resolves to an error message, or null when the browser is on its way to Shopify. */
  const install = useCallback(async (siteId: number | string, shop: string): Promise<string | null> => {
    setInstallingId(siteId);
    const res = await shopifyService.install(siteId, shop);
    if (res.success && res.data?.authorize_url) {
      window.location.assign(res.data.authorize_url);
      return null;
    }
    setInstallingId(null);
    return res.message || t("dashboard.shopify.installFailed");
  }, []);

  return { installingId, install };
};
