import React, { useEffect, useState } from "react";
import { Radar } from "./ScanLive";
import { formatNumber, t } from "../../i18n";
import { tx } from "../../i18n/rich";
import { ListChecks, Stethoscope, TrendingUp, Wrench } from "lucide-react";

/** What Sevof Doctor checks; they light up one by one for an "agent ready to work" feel. */
const getChecks = () => Array.from({ length: 12 }, (_, i) => t(`doctor.checks.c${i + 1}`));

const getJourney = () => [
  { icon: Stethoscope, title: t("doctor.journey.examTitle"), text: t("doctor.journey.examText"), tag: t("doctor.journey.free"), free: true },
  { icon: ListChecks, title: t("doctor.journey.diagTitle"), text: t("doctor.journey.diagText"), tag: t("doctor.journey.free"), free: true },
  { icon: Wrench, title: t("doctor.journey.treatTitle"), text: t("doctor.journey.treatText"), tag: t("doctor.journey.plan"), free: false },
  { icon: TrendingUp, title: t("doctor.journey.verifyTitle"), text: t("doctor.journey.verifyText"), tag: t("doctor.journey.auto"), free: false },
];

/** Approximate scan time for a number of pages (every scan starts from the homepage and the closest pages). */
export const scanTime = (pages: number) =>
  t(pages <= 20 ? "doctor.time.t20" : pages <= 50 ? "doctor.time.t50" : pages <= 500 ? "doctor.time.t500" : pages <= 1000 ? "doctor.time.t1000" : "doctor.time.tMax");

const SIZE_KEYS: Record<number, string> = { 20: "quick", 50: "standard", 500: "large" };
export const sizeInfo = (pages: number) => {
  const key = SIZE_KEYS[pages];
  return key
    ? { title: t(`doctor.size.${key}`), desc: t(`doctor.size.${key}Desc`), time: scanTime(pages) }
    : { title: t("doctor.size.full"), desc: t("doctor.size.fullDesc", { count: formatNumber(pages) }), time: scanTime(pages) };
};

/** A number the user typed, in Latin, Persian or Arabic-Indic digits → number (NaN if not a number) */
export const toNumber = (text: string) =>
  parseInt(
    text
      .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
      .replace(/[^\d]/g, ""),
    10,
  );

/** The SEO Doctor start screen before the first scan: an agent ready to examine this site. */
const fmt = (n: number) => formatNumber(n);
const ScanIntro: React.FC<{
  domain?: string;
  sizes?: { pages: number; allowed: boolean }[];
  minPages?: number;
  userMaxPages?: number;
  maxPages?: number;
  busy: boolean;
  onStart: (pages: number) => void;
  onPlans: () => void;
}> = ({ domain, sizes = [{ pages: 20, allowed: true }], minPages = 10, userMaxPages, maxPages, busy, onStart, onPlans }) => {
  const [index, setIndex] = useState(0);
  const [pages, setPages] = useState(sizes[0]?.pages ?? 20);
  // Custom number; empty = one of the preset sizes
  const CHECKS = getChecks();
  const [custom, setCustom] = useState("");
  const limit = userMaxPages ?? sizes.filter((s) => s.allowed).pop()?.pages ?? 20;
  const top = Math.max(maxPages ?? limit, limit);
  const typed = toNumber(custom);
  const customOk = custom === "" || (typed >= minPages && typed <= limit);
  const chosen = custom !== "" && customOk ? typed : pages;

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % CHECKS.length), 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-900/10 bg-surface shadow-sm">
      <style>{`
        @keyframes introIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        @keyframes caret{0%,49%{opacity:1}50%,100%{opacity:0}}
        @media (prefers-reduced-motion: reduce){.intro-anim{animation:none!important}}
      `}</style>

      <div className="bg-night theme-dark relative overflow-hidden p-6 text-white sm:p-8">

        <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-start">
          <Radar className="h-32 w-32 sm:h-40 sm:w-40" />

          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium">
              {t("doctor.intro.badge")}
            </span>
            <h2 className="mt-3 text-xl font-semibold leading-9 sm:text-2xl">
              {domain ? (
                tx("doctor.intro.titleDomain", { domain: <span dir="ltr" className="text-signal-text">{domain}</span> })
              ) : (
                t("doctor.intro.title")
              )}
            </h2>
            <p className="mt-2 text-sm leading-7 text-white/75">
              {t("doctor.intro.body")}
            </p>

            <p className="mt-3 h-6 overflow-hidden text-sm text-amber-300" aria-live="off">
              <span className="text-white/50">{t("doctor.intro.ready")}</span>
              <span key={index} className="intro-anim inline-block" style={{ animation: "introIn .35s ease-out" }}>
                {CHECKS[index]}
              </span>
              <span className="intro-anim ms-0.5 inline-block" style={{ animation: "caret 1s step-end infinite" }}>
                ▍
              </span>
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label={t("doctor.rescan.sizeAria")}>
              {sizes.map((size) => {
                const info = sizeInfo(size.pages);
                const selected = custom === "" && pages === size.pages;
                return (
                  <button
                    key={size.pages}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      if (!size.allowed) return onPlans();
                      setCustom("");
                      setPages(size.pages);
                    }}
                    className={`relative rounded-2xl border p-2.5 text-start transition sm:p-3 ${
                      selected ? "border-signal bg-white/15" : "border-white/15 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    {!size.allowed && (
                      <span className="absolute -top-2 end-2 rounded-full bg-signal px-1.5 py-0.5 text-xs font-semibold text-on-signal">{t("doctor.rescan.withPlan")}</span>
                    )}
                    <span className="block text-xs font-semibold sm:text-sm">{info.title}</span>
                    <span className="block text-xs text-white/75 sm:text-xs">{info.desc}</span>
                    <span className="mt-1 block text-xs text-signal-text sm:text-xs">{info.time}</span>
                  </button>
                );
              })}

              {/* last option: a custom number, up to the cap */}
              <label
                className={`relative block cursor-text rounded-2xl border p-2.5 text-start transition sm:p-3 ${
                  custom !== "" ? (customOk ? "border-signal bg-white/15" : "border-signal bg-white/10") : "border-dashed border-white/25 bg-white/5 hover:bg-white/10"
                }`}
              >
                <span className="block text-xs font-semibold sm:text-sm">{t("doctor.intro.custom")}</span>
                <input
                  inputMode="numeric"
                  autoComplete="off"
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                  placeholder={t("doctor.intro.rangePlaceholder", { min: fmt(minPages), max: fmt(top) })}
                  aria-invalid={!customOk}
                  className="mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-center text-sm font-medium text-white placeholder:text-sm placeholder:font-normal placeholder:text-white/40 focus:border-signal focus:outline-none"
                />
                <span className="mt-1 block text-xs text-signal-text sm:text-xs">{custom !== "" && customOk ? scanTime(typed) : t("doctor.intro.maxPages", { count: fmt(top) })}</span>
              </label>
            </div>

            {!customOk && (
              <p role="alert" className="mt-2 text-center text-sm font-medium text-amber-300 sm:text-start">
                {typed > limit && typed <= top ? (
                  <>
                    {t("doctor.intro.needPlan", { count: fmt(limit) })}
                    <button type="button" onClick={onPlans} className="underline">
                      {t("doctor.rescan.seePlans")}
                    </button>
                  </>
                ) : (
                  t("doctor.intro.enterRange", { min: fmt(minPages), max: fmt(top) })
                )}
              </p>
            )}

            <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row">
              <button
                type="button"
                disabled={busy || !customOk}
                onClick={() => onStart(chosen)}
                className="w-full rounded-lg bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone-200 disabled:opacity-60 sm:w-auto"
              >
                {busy ? t("doctor.rescan.starting") : t("doctor.intro.start")}
              </button>
              <span className="text-xs text-white/60">{t("doctor.intro.freeNote", { time: scanTime(chosen) })}</span>
            </div>
          </div>
        </div>
      </div>

      <ol className="grid border-b border-sunken sm:grid-cols-4">
        {getJourney().map((step, i) => (
          <li key={step.title} className="relative flex gap-3 border-sunken p-4 sm:flex-col sm:gap-2 sm:border-s sm:last:border-s-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-signal-soft text-signal-text" aria-hidden="true">
              <step.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="text-xs font-semibold text-ink">
                  {fmt(i + 1)}. {step.title}
                </span>
                <span className={`rounded-full px-1.5 py-0.5 text-xs font-medium ${step.free ? "bg-accent-soft text-accent-hover" : "bg-sunken text-ink-soft"}`}>
                  {step.tag}
                </span>
              </span>
              <span className="mt-0.5 block text-xs leading-5 text-muted">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="bg-surface p-4">
        <p className="mb-2 text-sm font-semibold text-ink-soft">{t("doctor.intro.checksTitle")}</p>
        <ul className="flex flex-wrap gap-1.5">
          {CHECKS.map((check, i) => (
            <li
              key={check}
              className={`rounded-full border px-2.5 py-1 text-xs transition duration-500 ${
                i === index ? "border-signal/30 bg-signal-soft font-medium text-signal-text shadow-sm" : "border-line bg-surface text-muted"
              }`}
            >
              {check}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-5 text-muted">
          {t("doctor.intro.polite")}
        </p>
      </div>
    </div>
  );
};

export default ScanIntro;
