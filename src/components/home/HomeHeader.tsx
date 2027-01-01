import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "../LanguageSwitcher";
import { ThemeButton } from "../ThemeToggle";
import { t } from "../../i18n";

export const getSections = () => [
  { id: "how", label: t("home.nav.how") },
  { id: "features", label: t("home.nav.features") },
  { id: "works-with", label: t("home.nav.worksWith") },
  { id: "pricing", label: t("home.nav.pricing") },
  { id: "questions", label: t("home.nav.questions") },
];

const HomeHeader: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto max-w-[1400px] rounded-2xl border border-line bg-surface shadow-card">
        <div className="flex h-14 items-center gap-1 pe-2 ps-3 sm:ps-4">
          <a href="#top" className="me-auto flex items-center gap-2.5 rounded-lg lg:me-6">
            <img src="/logo.svg" alt="" className="h-8 w-8" />
            <span className="text-lg font-semibold text-ink">Sevof</span>
          </a>
          <nav aria-label={t("home.nav.label")} className="me-auto hidden items-center lg:flex">
            {getSections().map(({ id, label }) => (
              <a key={id} href={`#${id}`} className="rounded-lg px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-sunken hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
          <LanguageSwitcher compact className="max-sm:hidden" />
          <ThemeButton />
          <Link to="/login" className="hidden h-9 items-center rounded-lg px-3 text-sm font-medium text-ink transition-colors hover:bg-sunken sm:flex">
            {t("home.cta.logIn")}
          </Link>
          <Link to="/signup" className="press ms-1 flex h-10 items-center whitespace-nowrap rounded-lg bg-signal px-4 text-sm font-semibold text-on-signal hover:bg-signal-hover">
            {t("home.cta.start")}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="home-menu"
            aria-label={open ? t("home.nav.close") : t("home.nav.open")}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-sunken lg:hidden"
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
        {open && (
          <nav id="home-menu" aria-label={t("home.nav.label")} className="border-t border-line p-2 lg:hidden">
            {getSections().map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="flex h-12 items-center rounded-lg px-3 text-base text-ink transition-colors hover:bg-sunken">
                {label}
              </a>
            ))}
            <div className="mt-1 flex items-center justify-between gap-2 border-t border-line px-1 pt-2 sm:hidden">
              <Link to="/login" className="flex h-11 items-center rounded-lg px-2 text-base font-medium text-ink">{t("home.cta.logIn")}</Link>
              <LanguageSwitcher />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default HomeHeader;
