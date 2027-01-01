import { t, formatDateTime as fmtDateTime, formatRelative as fmtRelative } from "../i18n";
export function formatDateTime(value?: string | null): string {
  return fmtDateTime(value);
}

export function formatRelative(value?: string | null): string {
  return fmtRelative(value);
}

export function getArticleStatusBadge(status: string): { text: string; cls: string } {
  switch (status) {
    case "completed":
      return { text: t("dashboard.articleStatus.completed"), cls: "bg-moss-100 text-moss-700" };
    case "failed":
      return { text: t("dashboard.articleStatus.failed"), cls: "bg-brick-100 text-brick-700" };
    case "pending":
      return { text: t("dashboard.articleStatus.pending"), cls: "bg-stone-100 text-stone-600" };
    case "creating_brief":
    case "generating_outline":
    case "generating_sections":
    case "reviewing":
      return { text: t("dashboard.articleStatus.generating"), cls: "bg-signal-soft text-accent-hover" };
    default:
      return { text: status, cls: "bg-stone-100 text-stone-600" };
  }
}

export function getIdeaStatusBadge(status: string): { text: string; cls: string } {
  switch (status) {
    case "approved":
      return { text: t("dashboard.ideaStatus.approved"), cls: "bg-moss-100 text-moss-700" };
    case "rejected":
      return { text: t("dashboard.ideaStatus.rejected"), cls: "bg-brick-100 text-brick-700" };
    case "used":
      return { text: t("dashboard.ideaStatus.used"), cls: "bg-stone-200 text-stone-600" };
    default:
      return { text: t("dashboard.ideaStatus.recommended"), cls: "bg-signal-soft text-signal-text" };
  }
}