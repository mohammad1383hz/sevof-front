import type { RefreshReason, RefreshStatus } from "../../services/api";
import { t, formatNumber } from "../../i18n";

/** Shared "article update" texts for the automation dashboard and the past-articles page. */

/** Object whose values are translated on every read (labels follow the active UI language). */
const translated = <K extends string>(prefix: string, keys: readonly K[]): Record<K, string> => {
  const out = {} as Record<K, string>;
  for (const key of keys) Object.defineProperty(out, key, { enumerable: true, get: () => t(`${prefix}.${key}`) });
  return out;
};

const REASONS = ["near_first_page", "declining", "low_ctr", "manual", "inbound_link"] as const;

export const REASON_LABEL: Record<RefreshReason, string> = translated("growth.reason", REASONS);

export const REASON_HINT: Record<RefreshReason, string> = translated("growth.reasonHint", REASONS);

const STATUS_CLS: Record<RefreshStatus, string> = {
  queued: "bg-sunken text-ink-soft",
  generating: "bg-sunken text-ink-soft",
  ready: "bg-signal-soft text-signal-text",
  applying: "bg-sunken text-ink-soft",
  applied: "bg-moss-50 text-moss-700",
  reverted: "bg-sunken text-muted",
  discarded: "bg-sunken text-muted",
  failed: "bg-brick-50 text-brick-600",
};

export const STATUS_LABEL: Record<RefreshStatus, { text: string; cls: string }> = Object.fromEntries(
  (Object.keys(STATUS_CLS) as RefreshStatus[]).map((status) => [
    status,
    { get text() { return t(`growth.status.${status}`); }, cls: STATUS_CLS[status] },
  ]),
) as Record<RefreshStatus, { text: string; cls: string }>;

export const BUSY_STATUSES: RefreshStatus[] = ["queued", "generating", "applying"];

/** Locale-aware number (name kept from the original Persian helper). */
export const fa = (n: number) => formatNumber(n);
export const faPos = (p: number | null) => (p == null ? "—" : formatNumber(p, { maximumFractionDigits: 1 }));
