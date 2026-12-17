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
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 bg-gradient-to-r rtl:bg-gradient-to-l from-[#2A1F4D] to-[#4935E0] p-4 text-white">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
            <RefreshCw className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p id="rescan-title" className="text-sm font-black leading-6">
              {domain ? (
                tx("doctor.rescan.titleDomain", { domain: <span dir="ltr" className="text-[#C9C2FF]">{domain}</span> })
              ) : (
                t("doctor.rescan.title")
              )}
            </p>
            <p className="text-[11px] opacity-80">{t("doctor.rescan.howMany")}</p>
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
                  className={`flex items-start gap-2.5 rounded-2xl border-2 p-3 text-right transition ${
                    selected ? "border-[#5B47FB] bg-[#EFEDFF]/50" : "border-[#F3F2FB] bg-white hover:border-[#5B47FB]/40"
                  } ${size.allowed ? "" : "opacity-80"}`}
                >
                  <Dot on={selected} />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-black text-[#0D0F23]">{info.title}</span>
                      {size.pages === lastPages && <span className="rounded-full bg-[#F3F2FB] px-1.5 py-0.5 text-[9px] font-bold text-[#7D819F]">{t("doctor.rescan.last")}</span>}
                      {!size.allowed && <span className="rounded-full bg-[#F0C27A] px-1.5 py-0.5 text-[9px] font-black text-[#2A1F4D]">{t("doctor.rescan.withPlan")}</span>}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#3B3F5C]">{info.desc}</span>
                    <span className="mt-0.5 block text-[10px] text-[#5B47FB]">{info.time}</span>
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
              className={`flex cursor-text items-start gap-2.5 rounded-2xl border-2 p-3 text-right transition ${
                useCustom ? "border-[#5B47FB] bg-[#EFEDFF]/50" : "border-dashed border-[#E4E5F0] bg-white hover:border-[#5B47FB]/40"
              }`}
            >
              <Dot on={useCustom} />
              <span className="min-w-0 flex-1">
                <label htmlFor="rescan-custom" className="block text-sm font-black text-[#0D0F23]">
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
                    className="w-28 rounded-lg border border-[#E4E5F0] bg-white px-2.5 py-1.5 text-center text-sm font-bold text-[#0D0F23] focus:border-[#5B47FB] focus:outline-none"
                  />
                  <span className="text-xs text-[#3B3F5C]">{t("doctor.rescan.pagesWord")}</span>
                </span>
                <span id="rescan-custom-hint" className="mt-1 block text-[10px] text-[#7D819F]">
                  {t("doctor.rescan.range", { min: fa(minPages), max: fa(limit) })}
                  {limit < top && t("doctor.rescan.rangePlan", { count: fa(top) })}
                  {useCustom && typed >= minPages && typed <= top && <span className="text-[#5B47FB]"> · {scanTime(typed)}</span>}
                </span>
                {useCustom && customError && customError !== "plan" && custom !== "" && (
                  <span role="alert" className="mt-1 block text-[11px] font-bold text-[#B3453A]">
                    {customError}
                  </span>
                )}
                {useCustom && customError === "plan" && (
                  <span role="alert" className="mt-1 block text-[11px] font-bold text-[#8A5A12]">
                    {t("doctor.rescan.needPlan", { count: fa(limit) })}{" "}
                    <button type="button" onClick={onPlans} className="underline">
                      {t("doctor.rescan.seePlans")}
                    </button>
                  </span>
                )}
              </span>
            </div>
          </div>

          <ul className="space-y-1 rounded-2xl bg-[#FAFAFE] p-3 text-[11px] leading-6 text-[#7D819F]">
            <li>{t("doctor.rescan.info1")}</li>
            <li>{t("doctor.rescan.info2")}</li>
            <li>{t("doctor.rescan.info3")}</li>
          </ul>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="rounded-xl border border-[#E4E5F0] px-4 py-2.5 text-xs font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]">
              {t("doctor.fix.cancel")}
            </button>
            <button
              ref={startRef}
              type="button"
              disabled={!ready}
              onClick={() => onStart(chosen)}
              className="rounded-xl bg-gradient-to-r rtl:bg-gradient-to-l from-[#6B4FB3] to-[#5B47FB] px-5 py-2.5 text-xs font-black text-white transition hover:brightness-110 disabled:opacity-50"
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
  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-[#5B47FB]" : "border-[#E4E5F0]"}`} aria-hidden="true">
    {on && <span className="h-2.5 w-2.5 rounded-full bg-[#5B47FB]" />}
  </span>
);

export default RescanDialog;
