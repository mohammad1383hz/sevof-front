import React, { useSyncExternalStore } from "react";
import { FileText, FolderTree, Lightbulb, PenLine, RefreshCw, Search, Send, ShieldCheck, ShoppingBag, Tag } from "lucide-react";
import { formatDate, formatNumber, t } from "../../i18n";

const never = () => () => undefined;

const dayName = (offset: number) => formatDate(Date.now() + offset * 86_400_000, { weekday: "short" });

/** The autopilot screen at work on an example site, drawn like the real one (ArticlesDashboardPage). The numbers are examples, and the note under it says so. */
const ProductWindow: React.FC = () => {
  // The page is drawn when the site is built; the weekdays are filled in when someone visits.
  const visiting = useSyncExternalStore(never, () => true, () => false);
  const day = (offset: number) => (visiting ? dayName(offset) : "");
  const nav = [
    { icon: RefreshCw, label: t("layout.nav.automation"), active: true },
    { icon: ShieldCheck, label: t("layout.nav.seoDoctor") },
    { icon: PenLine, label: t("layout.nav.contentSeo") },
    { icon: ShoppingBag, label: t("layout.nav.productSeo") },
    { icon: Tag, label: t("layout.nav.productPageSeo") },
    { icon: FolderTree, label: t("layout.nav.categorySeo") },
    { icon: FileText, label: t("layout.nav.articles") },
  ];
  const stats = [
    { icon: Search, value: 214, label: t("dashboard.agent.stats.keywords") },
    { icon: Lightbulb, value: 39, label: t("dashboard.agent.stats.opportunities") },
    { icon: FileText, value: 48, label: t("dashboard.agent.stats.written") },
    { icon: Send, value: 36, label: t("dashboard.agent.stats.published") },
  ];
  const articles = [
    { title: t("home.window.a1"), when: day(-2), state: "live" },
    { title: t("home.window.a2"), when: day(-1), state: "live" },
    { title: t("home.window.a3"), when: day(0), state: "writing" },
    { title: t("home.window.a4"), when: day(1), state: "next" },
    { title: t("home.window.a5"), when: day(2), state: "next" },
  ] as const;
  const states = {
    live: { tone: "bg-moss-50 text-moss-700", label: t("home.window.live") },
    writing: { tone: "bg-signal-soft text-signal-text", label: t("home.window.writing") },
    next: { tone: "bg-sunken text-muted", label: t("home.window.planned") },
  };

  return (
    <figure className="overflow-hidden rounded-t-2xl bg-frame shadow-float ring-1 ring-black/10">
      <div className="flex gap-2 p-2">
        <div className="hidden w-52 shrink-0 flex-col p-2 md:flex">
          <div className="mb-5 flex items-center gap-2.5 px-1">
            <img src="/logo.svg" alt="" className="h-7 w-7" />
            <span dir="ltr" className="truncate text-sm font-medium text-ink">brambleandrye.example</span>
          </div>
          {nav.map(({ icon: Icon, label, active }) => (
            <span key={label} className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm ${active ? "bg-surface font-medium text-ink shadow-card" : "text-ink-soft"}`}>
              <Icon className={`h-4 w-4 shrink-0 ${active ? "text-signal-text" : ""}`} strokeWidth={1.5} />
              <span className="truncate">{label}</span>
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1 rounded-xl border border-line bg-canvas p-4 sm:p-6">
          <p className="text-xl font-semibold text-ink sm:text-2xl">{t("layout.nav.automation")}</p>
          <div className="mt-3 flex gap-5 overflow-hidden border-b border-line text-sm font-medium">
            {(["tabOverview", "tabTopics", "tabGoogle", "tabConnection"] as const).map((tab, index) => (
              <span key={tab} className={`-mb-px whitespace-nowrap border-b-2 pb-2.5 ${index === 0 ? "border-signal text-ink" : "border-transparent text-muted"}`}>{t(`dashboard.page.${tab}`)}</span>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-base font-semibold text-ink">
                <span className="h-2.5 w-2.5 rounded-full bg-moss-600" />
                {t("dashboard.agent.onTitle")}
              </p>
              <span className="flex h-6 w-11 shrink-0 items-center justify-end rounded-full bg-signal p-1"><span className="h-4 w-4 rounded-full bg-white" /></span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3 rounded-xl border border-line p-3">
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal-text sm:flex"><Icon className="h-4 w-4" strokeWidth={1.5} /></span>
                  <span className="min-w-0">
                    <span className="block text-xl font-semibold leading-6 tabular-nums text-ink">{formatNumber(value)}</span>
                    <span className="block text-xs leading-4 text-muted">{label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ol className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface px-4 sm:px-5">
            {articles.map(({ title, when, state }) => (
              <li key={title} className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 py-3">
                <span className="text-xs text-muted">{when}</span>
                <span className="line-clamp-2 text-sm font-medium text-ink sm:line-clamp-1">{title}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${states[state].tone}`}>{states[state].label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="sr-only">{t("home.window.caption")}</figcaption>
    </figure>
  );
};

export default ProductWindow;
