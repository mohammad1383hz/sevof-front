const PENDING_KEY = "shopify.pendingShop";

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

/** Remembered while the merchant signs in, so the install continues afterwards. */
export const rememberPendingShop = (shop: string | null) => {
  try {
    if (shop) sessionStorage.setItem(PENDING_KEY, shop);
    else sessionStorage.removeItem(PENDING_KEY);
  } catch {
    // storage unavailable (private mode): the merchant can start again from Shopify
  }
};

export const pendingShopifyPath = (): string | null => {
  try {
    const shop = sessionStorage.getItem(PENDING_KEY);
    return shop ? `/shopify/connect?shop=${encodeURIComponent(shop)}` : null;
  } catch {
    return null;
  }
};
