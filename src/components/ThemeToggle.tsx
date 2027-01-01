import React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { profileService, tokenStorage } from "../services/api";
import { setTheme, useResolvedTheme, useThemeChoice, type ThemeChoice } from "../theme/theme";
import { t } from "../i18n";

/** Applies at once; a failed save only means the choice stays in this browser. */
const choose = (next: ThemeChoice) => {
  setTheme(next);
  if (tokenStorage.get()) void profileService.updateTheme(next);
};

/** One button: flips between light and dark. */
export const ThemeButton: React.FC<{ className?: string }> = ({ className = "" }) => {
  const dark = useResolvedTheme() === "dark";
  const label = dark ? t("common.theme.toLight") : t("common.theme.toDark");
  const Icon = dark ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={() => choose(dark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-sunken hover:text-ink ${className}`}
    >
      <Icon className="h-4 w-4" strokeWidth={1.5} />
    </button>
  );
};

const OPTIONS = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
] as const;

/** Light, dark or the device's setting. */
export const ThemePicker: React.FC = () => {
  const choice = useThemeChoice();
  return (
    <div role="radiogroup" aria-label={t("common.theme.label")} className="grid grid-cols-3 gap-1 rounded-xl bg-sunken p-1">
      {OPTIONS.map(({ value, icon: Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={choice === value}
          onClick={() => choose(value)}
          className={`flex h-9 min-w-0 items-center justify-center gap-2 rounded-lg px-2 text-sm transition-colors ${
            choice === value ? "bg-surface font-medium text-ink shadow-card" : "text-muted hover:text-ink"
          }`}
        >
          <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span className="truncate">{t(`common.theme.${value}`)}</span>
        </button>
      ))}
    </div>
  );
};
