// The address typed on the landing page, carried through sign-in to the new-analysis form.
// Session storage: it belongs to this tab and is forgotten with it.
const KEY = "sevofPendingSite";

export const readPendingSite = (): string => {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};

export const savePendingSite = (domain: string) => {
  try {
    if (domain) sessionStorage.setItem(KEY, domain);
    else sessionStorage.removeItem(KEY);
  } catch {
    // Storage blocked: the visitor types the address once more after signing in.
  }
};
