import React, { useEffect, useRef, useState } from "react";
import { Check, CircleAlert, Wrench } from "lucide-react";
import { prefersReducedMotion } from "./dots";
import { t } from "../../i18n";

const SECONDS = 7;
const KEYS = ["doctor", "products", "past", "chat"] as const;
type Key = (typeof KEYS)[number];

const Row: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-center gap-3 px-4 py-3.5 text-sm text-ink">{children}</li>
);

/** One small, readable piece of the real screen per feature. */
const Scene: React.FC<{ feature: Key }> = ({ feature }) => {
  if (feature === "doctor")
    return (
      <ul className="divide-y divide-line">
        {(["one", "two", "three", "four"] as const).map((key, index) => {
          const state = (["fixed", "fixed", "fixing", "open"] as const)[index];
          const Icon = { fixed: Check, fixing: Wrench, open: CircleAlert }[state];
          const tone = { fixed: "text-moss-600", fixing: "text-signal-text", open: "text-amber-600" }[state];
          return (
            <Row key={key}>
              <Icon className={`h-4 w-4 shrink-0 ${tone}`} strokeWidth={1.75} />
              <span className="min-w-0 flex-1">{t(`home.features.doctor.${key}`)}</span>
              <span className={`shrink-0 text-xs font-medium ${tone}`}>{t(`home.features.doctor.${state}`)}</span>
            </Row>
          );
        })}
      </ul>
    );
  if (feature === "products")
    return (
      <div className="divide-y divide-line">
        {(["before", "after"] as const).map((side) => (
          <div key={side} className="p-5">
            <p className={`text-xs font-medium ${side === "after" ? "text-moss-600" : "text-muted"}`}>{t(`home.features.products.${side}`)}</p>
            <p className="mt-2 text-base font-semibold text-ink">{t(`home.features.products.${side}Title`)}</p>
            <p className="mt-1.5 text-sm leading-6 text-ink-soft">{t(`home.features.products.${side}Body`)}</p>
          </div>
        ))}
      </div>
    );
  if (feature === "past")
    return (
      <div className="p-5">
        <p className="text-sm font-semibold text-ink">{t("home.features.past.article")}</p>
        <p className="mt-1 text-xs text-muted">{t("home.features.past.clicks")}</p>
        <svg viewBox="0 0 400 170" className="mt-5 w-full overflow-visible rtl:-scale-x-100" aria-hidden="true">
          {[20, 70, 120].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="var(--color-line)" />)}
          <path d="M0 52 C40 48 70 70 110 84 S180 118 212 120" fill="none" stroke="var(--color-stone-400)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M212 120 C245 120 262 92 300 66 S362 26 400 20" fill="none" stroke="var(--color-signal)" strokeWidth="3" strokeLinecap="round" />
          <line x1="212" x2="212" y1="20" y2="150" stroke="var(--color-ink)" strokeDasharray="3 4" />
          <circle cx="212" cy="120" r="5" fill="var(--color-surface)" stroke="var(--color-ink)" strokeWidth="2" />
        </svg>
        <p className="mt-2 text-center text-xs font-medium text-ink">{t("home.features.past.marker")}</p>
      </div>
    );
  return (
    <div className="space-y-4 p-5">
      <p className="ms-auto w-fit max-w-[85%] rounded-2xl rounded-ee-md bg-action px-4 py-3 text-sm leading-6 text-on-action">{t("home.features.chat.ask")}</p>
      <div className="max-w-[92%] rounded-2xl rounded-es-md bg-sunken px-4 py-3 text-sm leading-6 text-ink">
        {t("home.features.chat.reply")}
        <p className="mt-3 border-s-2 border-signal ps-3 text-ink-soft">{t("home.features.chat.edit")}</p>
      </div>
    </div>
  );
};

/** Moves on by itself until someone picks one; the line under the open item is the clock. */
const Features: React.FC = () => {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(() => !prefersReducedMotion());
  const [seen, setSeen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.3 });
    if (rootRef.current) observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" aria-labelledby="features-title" className="home-section">
      <h2 id="features-title" className="display max-w-[16ch] text-5xl text-ink sm:text-7xl lg:text-8xl">{t("home.features.title")}</h2>
      <div ref={rootRef} className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          {KEYS.map((key, index) => {
            const open = index === active;
            return (
              <div key={key} className="border-t border-line last:border-b">
                <h3>
                  <button
                    type="button"
                    id={`feature-${key}`}
                    aria-expanded={open}
                    aria-controls="feature-panel"
                    onClick={() => {
                      setActive(index);
                      setAuto(false);
                    }}
                    className={`w-full scroll-mt-24 py-5 text-start text-xl font-semibold transition-colors sm:text-2xl ${open ? "text-ink" : "text-muted hover:text-ink"}`}
                  >
                    {t(`home.features.${key}.title`)}
                  </button>
                </h3>
                {open && (
                  <>
                    <p className="max-w-[48ch] pb-6 text-base leading-7 text-muted">{t(`home.features.${key}.body`)}</p>
                    <div aria-hidden="true" className="h-0.5 overflow-hidden bg-line">
                      <div
                        key={`${active}-${auto}`}
                        onAnimationEnd={() => setActive((index + 1) % KEYS.length)}
                        className={`h-full origin-left bg-signal rtl:origin-right ${auto ? "home-clock" : ""}`}
                        style={{ animationDuration: `${SECONDS}s`, animationPlayState: seen ? "running" : "paused" }}
                      />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
        <div
          id="feature-panel"
          role="region"
          aria-labelledby={`feature-${KEYS[active]}`}
          className="flex min-h-[24rem] items-center rounded-3xl bg-night theme-dark p-4 sm:min-h-[32rem] sm:p-10"
        >
          <div key={active} className="w-full animate-fade-in overflow-hidden rounded-2xl border border-line bg-surface shadow-float">
            <Scene feature={KEYS[active]} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
