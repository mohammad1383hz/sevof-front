import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { t } from "../i18n";

interface BackToDashboardButtonProps {
  /** Without a site the dashboard shows its "no site yet" state. */
  siteId?: number | string | null;
  className?: string;
}

/** Shown on every page that opens from the Autopilot dashboard. */
const BackToDashboardButton: React.FC<BackToDashboardButtonProps> = ({ siteId, className = "" }) => (
  <Link
    to={siteId ? `/sites/${siteId}/dashboard` : "/sites/dashboard"}
    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-sunken hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${className}`}
  >
    <ArrowLeft className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
    {t("layout.nav.backToAutopilot")}
  </Link>
);

export default BackToDashboardButton;
