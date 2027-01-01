import React, { useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import { fa } from "../dashboard/refreshLabels";
import { scanTime, sizeInfo, toNumber } from "./ScanIntro";
import { t } from "../../i18n";
import { tx } from "../../i18n/rich";

/**
 * "Scan again": the user picks how many pages to scan each time — a preset size or a custom number.
 * The last scan's size is preselected; a size that needs a plan leads to the plans page.
 */
const RescanDialog: React.FC<{
  domain?: string;
  sizes: { pages: number; allowed: boolean }[];
  /** Smallest custom number */
  minPages?: number;
  /** Largest number this user may enter (free is lower than paid) */
  userMaxPages?: number;
  /** Overall cap (with a plan) */
  maxPages?: number;
  lastPages?: number;
  busy: boolean;
  onStart: (pages: number) => void;
  onPlans: () => void;
  onClose: () => void;
}> = ({ domain, sizes, minPages = 10, userMaxPages, maxPages, lastPages, busy, onStart, onPlans, onClose }) => {
  const usable = sizes.filter((s) => s.allowed);
  const limit = userMaxPages ?? usable[usable.length - 1]?.pages ?? 20;
  const top = Math.max(maxPages ?? limit, limit);
  const preset = sizes.some((s) => s.pages === lastPages);
  const [pages, setPages] = useState<number>(usable.find((s) => s.pages === lastPages)?.pages ?? usable[0]?.pages ?? sizes[0]?.pages ?? 20);
  // The last scan used a custom number: prefill it
  const [custom, setCustom] = useState<string>(lastPages && !preset ? String(lastPages) : "");
  const [useCustom, setUseCustom] = useState(!!lastPages && !preset && lastPages <= limit);
  const startRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const typed = toNumber(custom);
  const customError = !useCustom
    ? null
    : !typed
      ? t("doctor.rescan.enterPages")
      : typed < minPages
        ? t("doctor.rescan.min", { count: fa(minPages) })
        : typed > top
          ? t("doctor.rescan.max", { count: fa(top) })
          : typed > limit
            ? "plan"
            : null;
  const chosen = useCustom ? typed : pages;
  const ready = !busy && (!useCustom || customError === null);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-3 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="rescan-title"
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-surface shadow-float"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-night theme-dark flex items-center gap-3 p-4 text-white">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
            <RefreshCw className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p id="rescan-title" className="text-sm font-semibold leading-6">
              {domain ? (
                tx("doctor.rescan.titleDomain", { domain: <span dir="ltr" className="text-signal-text">{domain}</span> })
              ) : (
                t("doctor.rescan.title")
              )}
            </p>
            <p className="text-sm opacity-80">{t("doctor.rescan.howMany")}</p>
          </div>
          <button type="button" onClick={onClose} className="self-start text-xl leading-none opacity-70 hover:opacity-100" aria-label={t("doctor.gate.close")}>
            ×
          </button>
        </div>

        <div className="space-y-4 overflow-auto p-4 sm:p-5">
          <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={t("doctor.rescan.sizeAria")}>
            {sizes.map((size) => {
              const info = sizeInfo(size.pages);
              const selected = !useCustom && pages === size.pages;
              return (
                <button
                  key={size.pages}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    if (!size.allowed) return onPlans();
                    setUseCustom(false);
                    setPages(size.pages);
                  }}
                  className={`flex items-start gap-2.5 rounded-2xl border-2 p-3 text-start transition ${
                    selected ? "border-signal bg-accent-soft/50" : "border-sunken bg-surface hover:border-accent/40"
                  }`}
                >
                  <Dot on={selected} />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-semibold text-ink">{info.title}</span>
                      {size.pages === lastPages && <span className="rounded-full bg-sunken px-1.5 py-0.5 text-xs font-medium text-muted">{t("doctor.rescan.last")}</span>}
                      {!size.allowed && <span className="rounded-full bg-signal px-1.5 py-0.5 text-xs font-semibold text-on-signal">{t("doctor.rescan.withPlan")}</span>}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-soft">{info.desc}</span>
                    <span className="mt-0.5 block text-xs text-accent">{info.time}</span>
                  </span>
                </button>
              );
            })}

            {/* custom number */}
            <div
              role="radio"
              aria-checked={useCustom}
              tabIndex={-1}
              onClick={() => {
                setUseCustom(true);
                inputRef.current?.focus();
              }}
              className={`flex cursor-text items-start gap-2.5 rounded-2xl border-2 p-3 text-start transition ${
                useCustom ? "border-signal bg-accent-soft/50" : "border-dashed border-line bg-surface hover:border-accent/40"
              }`}
            >
              <Dot on={useCustom} />
              <span className="min-w-0 flex-1">
                <label htmlFor="rescan-custom" className="block text-sm font-semibold text-ink">
                  {t("doctor.rescan.custom")}
                </label>
                <span className="mt-1.5 flex items-center gap-2">
                  <input
                    ref={inputRef}
                    id="rescan-custom"
                    inputMode="numeric"
                    autoComplete="off"
                    value={custom}
                    onFocus={() => setUseCustom(true)}
                    onChange={(e) => {
                      setUseCustom(true);
                      setCustom(e.target.value);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && ready && onStart(chosen)}
                    placeholder={t("doctor.rescan.example", { count: Math.min(limit, 300) })}
                    aria-describedby="rescan-custom-hint"
                    aria-invalid={useCustom && customError !== null}
                    className="w-28 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-center text-sm font-medium text-ink focus:border-accent focus:outline-none"
                  />
                  <span className="text-xs text-ink-soft">{t("doctor.rescan.pagesWord")}</span>
                </span>
                <span id="rescan-custom-hint" className="mt-1 block text-xs text-muted">
                  {t("doctor.rescan.range", { min: fa(minPages), max: fa(limit) })}
                  {limit < top && t("doctor.rescan.rangePlan", { count: fa(top) })}
                  {useCustom && typed >= minPages && typed <= top && <span className="text-accent"> · {scanTime(typed)}</span>}
                </span>
                {useCustom && customError && customError !== "plan" && custom !== "" && (
                  <span role="alert" className="mt-1 block text-xs font-medium text-brick-600">
                    {customError}
                  </span>
                )}
                {useCustom && customError === "plan" && (
                  <span role="alert" className="mt-1 block text-xs font-medium text-amber-700">
                    {t("doctor.rescan.needPlan", { count: fa(limit) })}{" "}
                    <button type="button" onClick={onPlans} className="underline">
                      {t("doctor.rescan.seePlans")}
                    </button>
                  </span>
                )}
              </span>
            </div>
          </div>

          <ul className="space-y-1 rounded-2xl bg-surface p-3 text-sm leading-6 text-muted">
            <li>{t("doctor.rescan.info1")}</li>
            <li>{t("doctor.rescan.info2")}</li>
            <li>{t("doctor.rescan.info3")}</li>
          </ul>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-ink-soft hover:bg-sunken">
              {t("doctor.fix.cancel")}
            </button>
            <button
              ref={startRef}
              type="button"
              disabled={!ready}
              onClick={() => onStart(chosen)}
              className="bg-signal rounded-xl px-5 py-2.5 text-sm font-semibold text-on-signal transition hover:bg-signal-hover disabled:opacity-50"
            >
              {busy ? t("doctor.rescan.starting") : useCustom ? (customError === null ? t("doctor.rescan.startCount", { count: fa(chosen) }) : t("doctor.rescan.start")) : t("doctor.rescan.startSize", { size: sizeInfo(pages).title, count: fa(pages) })}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Dot: React.FC<{ on: boolean }> = ({ on }) => (
  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-signal" : "border-line"}`} aria-hidden="true">
    {on && <span className="h-2.5 w-2.5 rounded-full bg-signal" />}
  </span>
);

export default RescanDialog;
