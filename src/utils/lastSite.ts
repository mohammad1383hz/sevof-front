// The site the user last worked on in this tab. Plans, profile and partnership belong to no site,
// but their side menu still has to lead back to it.
const KEY = "sevofLastSite";

export const getLastSite = (): string | undefined => {
  try {
    return sessionStorage.getItem(KEY) ?? undefined;
  } catch {
    return undefined;
  }
};

export const setLastSite = (siteId: number | string | null) => {
  try {
    if (siteId === null) sessionStorage.removeItem(KEY);
    else sessionStorage.setItem(KEY, String(siteId));
  } catch {
    // Storage is blocked: the menu simply opens without a site.
  }
};
