import type { ShopifyAccess } from "../services/api";

const DRAFT_KEY = "shopify.ownApp.";

/**
 * "my-store", "my-store.myshopify.com", a store URL or an admin URL (admin.shopify.com/store/my-store)
 * → "my-store.myshopify.com". Returns null when it isn't a store address; the server validates again.
 */
export const normalizeShop = (value: string | null | undefined): string | null => {
  const address = (value ?? "").trim().toLowerCase().replace(/^https?:\/\//, "");
  const adminStore = address.match(/^admin\.shopify\.com\/store\/([^/?#]+)/)?.[1];
  let shop = adminStore ?? address.split(/[/?#]/)[0];
  if (shop && !shop.includes(".")) shop = `${shop}.myshopify.com`;
  return /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(shop) ? shop : null;
};

export interface OwnAppDraft {
  shop: string;
  clientId: string;
  access: ShopifyAccess;
}

/** What was typed before leaving for Shopify, so a failed attempt doesn't start from zero. Never the secret. */
export const rememberOwnApp = (siteId: number | string, draft: OwnAppDraft | null) => {
  try {
    if (draft) sessionStorage.setItem(DRAFT_KEY + siteId, JSON.stringify(draft));
    else sessionStorage.removeItem(DRAFT_KEY + siteId);
  } catch {
    // storage unavailable: the form is simply empty again
  }
};

export const recallOwnApp = (siteId: number | string): OwnAppDraft | null => {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY + siteId) ?? "null");
    return draft && typeof draft.shop === "string" && typeof draft.clientId === "string"
      ? { shop: draft.shop, clientId: draft.clientId, access: draft.access === "blog" ? "blog" : "full" }
      : null;
  } catch {
    return null;
  }
};
