// Light / dark mode. The choice lives in localStorage (read by the inline script in index.html
// before the first paint) and, for signed-in users, on the account.
import { useSyncExternalStore } from "react";

export type ThemeChoice = "light" | "dark" | "system";

const KEY = "sevofTheme";
const listeners = new Set<() => void>();
const media = window.matchMedia("(prefers-color-scheme: dark)");

export const isThemeChoice = (value: unknown): value is ThemeChoice =>
  value === "light" || value === "dark" || value === "system";

function read(): ThemeChoice | null {
  try {
    const value = localStorage.getItem(KEY);
    return isThemeChoice(value) ? value : null;
  } catch {
    return null;
  }
}

let choice: ThemeChoice = read() ?? "system";
let chosen = read() !== null;

export const resolvedTheme = (): "light" | "dark" =>
  choice === "system" ? (media.matches ? "dark" : "light") : choice;

function apply() {
  const mode = resolvedTheme();
  document.documentElement.dataset.theme = mode;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--color-frame").trim());
  listeners.forEach((notify) => notify());
}

/** False until someone picks a mode in this browser. */
export const hasThemeChoice = () => chosen;

export function setTheme(next: ThemeChoice) {
  choice = next;
  chosen = true;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage blocked: the choice simply lasts until the page closes.
  }
  apply();
}

media.addEventListener("change", () => choice === "system" && apply());
window.addEventListener("storage", (event) => {
  if (event.key !== KEY) return;
  choice = read() ?? "system";
  apply();
});
apply();

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => void listeners.delete(notify);
};

export const useThemeChoice = () => useSyncExternalStore(subscribe, () => choice, () => "system" as ThemeChoice);
export const useResolvedTheme = () => useSyncExternalStore(subscribe, resolvedTheme, () => "light" as const);
