import React, { useEffect, useState } from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SiteAudit } from "../../services/api";
import { Spinner, StatusBadge, shortUrl } from "./shared";
import { formatNumber, t } from "../../i18n";

type StepState = "done" | "active" | "pending";

const elapsed = (from: string | null, now: number) => {
  if (!from) return `${fa(0)}:${formatNumber(0, { minimumIntegerDigits: 2 })}`;
  const s = Math.max(0, Math.floor((now - new Date(from).getTime()) / 1000));
  return `${fa(Math.floor(s / 60))}:${formatNumber(s % 60, { minimumIntegerDigits: 2 })}`;
};

const StepIcon: React.FC<{ state: StepState }> = ({ state }) =>
  state === "done" ? (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal text-xs font-semibold text-on-signal" aria-hidden="true">
      ✓
    </span>
  ) : state === "active" ? (
    <Spinner className="h-5 w-5" />
  ) : (
    <span className="h-5 w-5 shrink-0 rounded-full border-2 border-line" aria-hidden="true" />
  );

/** Animated radar: the feel of "a system that is checking your site". */
export const Radar: React.FC<{ className?: string }> = ({ className = "h-24 w-24 sm:h-28 sm:w-28" }) => (
  <div className={`relative shrink-0 ${className}`} aria-hidden="true">
    <div className="absolute inset-0 rounded-full border border-accent/25 bg-accent-soft/40" />
    <div className="absolute inset-[18%] rounded-full border border-accent/25" />
    <div className="absolute inset-[36%] rounded-full border border-accent/30" />
    <div
      className="absolute inset-0 animate-spin rounded-full motion-reduce:animate-none"
      style={{ animationDuration: "2.6s", background: "conic-gradient(from 0deg, rgb(var(--rgb-signal) / .45), rgb(var(--rgb-signal) / 0) 28%)" }}
    />
    <span className="absolute start-[28%] top-[30%] h-1.5 w-1.5 rounded-full bg-signal" />
    <span className="absolute bottom-[26%] end-[24%] h-1.5 w-1.5 rounded-full bg-amber-500" />
    <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
  </div>
);

const Counter: React.FC<{ label: string; value: React.ReactNode; tone?: string }> = ({ label, value, tone = "text-ink" }) => (
  <div className="rounded-xl border border-sunken bg-surface px-3 py-2">
    <p className={`text-lg font-semibold tabular-nums ${tone}`}>{value}</p>
    <p className="text-sm text-muted">{label}</p>
  </div>
);

/** Live scan view: steps, counters and the pages being read right now. */
const ScanLive: React.FC<{ audit: SiteAudit; stopping?: boolean; onStop?: () => void }> = ({ audit, stopping = false, onStop }) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const c = audit.site_checks;
  const live = audit.summary?.live ?? {};
  const prepared = !!c;
  const crawling = audit.status === "crawling" && prepared;
  const analyzing = audit.status === "analyzing";
  const found = Math.min(audit.pages_found ?? 0, audit.max_pages);
  const imagesTotal = live.images_total ?? 0;
  const imagesChecked = live.images_checked ?? 0;
  const checksUnknown = c?.redirect_checks === "unknown";

  const steps: { title: string; detail?: string; state: StepState }[] = [
    { title: t("doctor.live.connect"), detail: c?.origin ?? undefined, state: prepared ? "done" : "active" },
    { title: t("doctor.live.robots"), detail: prepared ? (c?.robots_found ? t("doctor.live.robotsFound") : t("doctor.live.robotsMissing")) : undefined, state: prepared ? "done" : "pending" },
    { title: t("doctor.live.sitemap"), detail: prepared ? (c?.sitemap_found ? t("doctor.live.sitemapFound", { count: fa(c?.sitemap_urls ?? 0) }) : c?.sitemap_found === null ? t("doctor.live.sitemapSlow") : t("doctor.live.sitemapMissing")) : undefined, state: prepared ? "done" : "pending" },
    {
      title: t("doctor.live.checks"),
      detail: prepared
        ? checksUnknown
          ? t("doctor.live.checksUnknown")
          : [c?.https ? t("doctor.live.httpsOk") : t("doctor.live.noHttps"), c?.www_duplicate ? t("doctor.live.wwwDup") : t("doctor.live.wwwOk"), c?.soft_404 ? t("doctor.live.soft404") : t("doctor.live.ok404")].join(" · ")
        : undefined,
      state: prepared ? "done" : "pending",
    },
    {
      title: t("doctor.live.crawl"),
      detail: audit.pages_crawled ? t("doctor.live.crawlDetail", { done: fa(audit.pages_crawled), total: fa(Math.max(found, audit.pages_crawled)) }) : undefined,
      state: analyzing ? "done" : crawling ? "active" : "pending",
    },
    {
      title: t("doctor.live.images"),
      detail: analyzing && imagesTotal ? t("doctor.live.imagesDetail", { done: fa(imagesChecked), total: fa(imagesTotal) }) : undefined,
      state: analyzing ? (imagesTotal && imagesChecked >= imagesTotal ? "done" : "active") : "pending",
    },
    { title: t("doctor.live.analyze"), detail: t("doctor.live.analyzeDetail"), state: analyzing && imagesTotal && imagesChecked >= imagesTotal ? "active" : "pending" },
  ];

  const percent = analyzing ? 92 + Math.min(7, (imagesChecked / Math.max(1, imagesTotal)) * 7) : crawling ? 8 + (audit.pages_crawled / Math.max(1, found || audit.pages_crawled)) * 82 : prepared ? 8 : 3;
  const avgMs = audit.pages_crawled ? Math.round((live.ms ?? 0) / audit.pages_crawled) : 0;

  return (
    <div className="space-y-3" role="status" aria-live="polite">
      <style>{`@keyframes seoFeedIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}`}</style>

      <div className="rounded-2xl border border-accent/20 bg-surface p-4 sm:p-5">
        <div className="flex items-center gap-4">
          <Radar />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-accent">{t("doctor.live.examining")}</p>
            <p className="mt-0.5 truncate text-base font-semibold text-ink sm:text-lg" dir="ltr">
              {c?.origin ?? audit.start_url}
            </p>
            <p className="mt-1 text-sm text-muted">
              {t("doctor.live.elapsed")} <span className="font-medium tabular-nums text-ink">{elapsed(audit.started_at, now)}</span>
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-sunken" role="progressbar" aria-valuenow={Math.round(percent)} aria-valuemin={0} aria-valuemax={100}>
              <div className="bg-signal h-full rounded-full transition duration-700" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          <Counter label={t("doctor.live.pagesChecked")} value={fa(audit.pages_crawled)} />
          <Counter label={t("doctor.live.errors")} value={fa(live.error ?? 0)} tone="text-brick-600" />
          <Counter label={t("doctor.live.warnings")} value={fa(live.warning ?? 0)} tone="text-amber-700" />
          <Counter label={t("doctor.live.notices")} value={fa(live.notice ?? 0)} tone="text-stone-700" />
          <Counter label={t("doctor.live.broken")} value={fa(live.broken ?? 0)} tone={(live.broken ?? 0) > 0 ? "text-brick-600" : undefined} />
          <Counter label={t("doctor.live.avg")} value={avgMs ? `${fa(Math.round(avgMs / 100) / 10)}s` : "—"} />
        </div>

        {(live.timeouts ?? 0) >= 3 && (
          <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-800">
            {t("doctor.live.timeouts", { count: fa(live.timeouts ?? 0) })}
          </p>
        )}
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ol className="space-y-2.5 rounded-2xl border border-line bg-surface p-4">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-2.5">
              <StepIcon state={s.state} />
              <div className="min-w-0">
                <p className={`text-sm font-medium ${s.state === "pending" ? "text-muted" : "text-ink"}`}>{s.title}</p>
                {s.detail && s.state !== "pending" && <p className="mt-0.5 truncate text-sm text-muted">{s.detail}</p>}
              </div>
            </li>
          ))}
        </ol>

        <div className="overflow-hidden rounded-2xl border border-line bg-night theme-dark text-ink-soft">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-brick-300" />
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            <span className="h-2 w-2 rounded-full bg-signal" />
            <span className="ms-2 text-xs text-muted">{t("doctor.live.feed")}</span>
          </div>
          <ul className="min-h-[14rem] space-y-1 p-2.5 text-sm" dir="ltr">
            {audit.recent.length === 0 && (
              <li className="flex items-center gap-2 text-muted">
                <Spinner /> connecting to {c?.origin ?? audit.start_url} …
              </li>
            )}
            {audit.recent.map((p) => {
              const n = p.issues ? p.issues.error + p.issues.warning + p.issues.notice : 0;
              return (
                <li key={p.id} className="flex items-center gap-2" style={{ animation: "seoFeedIn .35s ease-out" }}>
                  <StatusBadge status={p.status} blocked={p.blocked} />
                  <span className="min-w-0 flex-1 truncate">{shortUrl(p.url)}</span>
                  {p.ms != null && <span className="shrink-0 font-mono text-muted">{p.ms}ms</span>}
                  {p.issues && (
                    <span className={`shrink-0 rounded px-1.5 ${p.issues.error ? "bg-brick-600/30 text-brick-300" : n ? "bg-amber-500/25 text-amber-300" : "bg-white/10 text-ink-soft"}`}>
                      {n ? `${n} issue${n > 1 ? "s" : ""}` : "ok"}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {onStop && audit.status !== "analyzing" && (
        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            disabled={stopping}
            onClick={onStop}
            className="rounded-2xl border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink-soft shadow-sm transition hover:border-accent/40 hover:bg-surface disabled:opacity-60"
          >
            {stopping ? t("doctor.live.stopping") : audit.pages_crawled > 0 ? t("doctor.live.stop", { count: fa(audit.pages_crawled) }) : t("doctor.live.cancel")}
          </button>
          {audit.pages_crawled > 0 && <span className="text-xs text-muted">{t("doctor.live.stopHint")}</span>}
        </div>
      )}

      <p className="text-center text-sm text-muted">
        {t("doctor.live.polite")}
      </p>
    </div>
  );
};

export default ScanLive;
