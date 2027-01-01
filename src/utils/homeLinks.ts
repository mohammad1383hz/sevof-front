import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const QUESTIONS = ["review", "language", "ranking", "billing", "access", "own"] as const;

/** Link state that asks the next page to start at its top, or at the link's #target. */
export const ARRIVE = { arrive: true };

/** Opens the item a link points at: a feature, or a question. */
export const openItem = (id: string) => {
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) target.open = true;
  else if (target?.getAttribute("aria-expanded") === "false") target.click();
};

/**
 * Reloading the landing page starts it at the top, wherever the browser remembers it was.
 * (A section in the address is dropped earlier, by the first script in index.html.)
 * The browser's own scroll memory is paused only while the page loads.
 */
const reloadedHome =
  window.location.pathname === "/" &&
  (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "reload";
if (reloadedHome) {
  window.history.scrollRestoration = "manual";
  window.addEventListener("load", () => window.setTimeout(() => (window.history.scrollRestoration = "auto"), 500), { once: true });
}

/** A "/privacy#google" address opened directly: the browser looked for the target before the page was drawn. */
let freshLoad = true;

/**
 * Scrolls once after a link from another public page, or to the #target of a fresh load. The request is cleared right away, so
 * switching language (which re-mounts the page) keeps the reader where they were.
 */
export const useArrival = () => {
  const { pathname, search, hash, state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fresh = freshLoad && Boolean(hash);
    if (freshLoad && reloadedHome) {
      freshLoad = false;
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    freshLoad = false;
    if (!state?.arrive && !fresh) return;
    const id = hash.slice(1);
    openItem(id);
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    navigate({ pathname, search, hash }, { replace: true, state: null });
  }, [pathname, search, hash, state, navigate]);
};
