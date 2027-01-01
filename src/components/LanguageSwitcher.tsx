// src/components/LanguageSwitcher.tsx
import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LANGUAGES, getLanguageInfo, setLanguage, t, useLang, type Lang } from "../i18n";

interface LanguageSwitcherProps {
  /** Open the menu above the button (e.g. when placed at the bottom of the sidebar). */
  openUp?: boolean;
  /** Stretch the button to the full width of its container. */
  fullWidth?: boolean;
  className?: string;
  /** Small top-bar variant: globe + language code only (e.g. "EN"). */
  compact?: boolean;
  /** Line the menu up with the start of the button (when the button is at the start of a row). */
  alignStart?: boolean;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ openUp = false, fullWidth = false, className = "", compact = false, alignStart = false }) => {
  const lang = useLang();
  const current = getLanguageInfo(lang);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (code: Lang) => {
    setOpen(false);
    if (code !== lang) void setLanguage(code);
  };

  return (
    <div ref={rootRef} className={`relative ${fullWidth ? "w-full" : "inline-block"} ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("common.language.label")}
        title={t("common.language.label")}
        className={`flex items-center rounded-lg text-sm font-medium text-ink-soft transition-colors hover:bg-sunken hover:text-ink ${
 compact ? "h-9 gap-1.5 px-2.5" : "h-9 gap-2 border border-line bg-surface px-3"
 } ${
 fullWidth ? "w-full" : ""
 }`}
      >
        <Globe className="h-4 w-4 shrink-0" strokeWidth={1.5} />
        <span className={fullWidth ? "flex-1 text-start" : ""}>{compact ? lang.toUpperCase() : current.nativeName}</span>
        <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t("common.language.label")}
          className={`absolute z-[80] min-w-[11rem] overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-card ${
            openUp ? "bottom-full mb-2" : "top-full mt-2"
          } ${fullWidth ? "inset-x-0" : alignStart ? "start-0" : "end-0"}`}
        >
          {LANGUAGES.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                lang={l.locale}
                dir={l.dir}
                onClick={() => choose(l.code)}
                className={`flex w-full items-center gap-2.5 px-3 py-2 text-sm transition hover:bg-sunken ${
                  l.code === lang ? "font-medium text-accent" : "text-ink"
                }`}
              >
                <span className="flex-1 text-start">{l.nativeName}</span>
                {l.code === lang && <Check className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
