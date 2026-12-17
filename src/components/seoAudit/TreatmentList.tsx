import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Crown,
  Eye,
  FileText,
  Globe,
  Heading1,
  ImageOff,
  Languages,
  Link2,
  Package,
  Ruler,
  Share2,
  Sparkles,
  Tag,
  Type,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAuditResponse, SeoIssueGroup } from "../../services/api";
import { t } from "../../i18n";

const PLUGIN_URL = "/downloads/wordpress-plugin.zip";

/** Icon for each issue type (same style as Product Page SEO). */
const ICON: Record<string, LucideIcon> = {
  img_alt_missing: ImageOff,
  img_no_dimensions: Ruler,
  meta_desc_missing: FileText,
  meta_desc_short: FileText,
  meta_desc_long: FileText,
  meta_desc_duplicate: FileText,
  title_missing: Type,
  title_short: Type,
  title_long: Type,
  title_duplicate: Type,
  home_title_weak: Type,
  h1_multiple: Heading1,
  site_search_hidden: Eye,
  site_name_missing: Tag,
  site_tagline_default: Tag,
  no_seo_plugin: Globe,
  og_missing: Share2,
  canonical_missing: Link2,
  arabic_chars: Languages,
};

const SEVERITY_CHIP: Record<string, { label: string; chip: string; icon: string }> = {
  error: { get label() { return t("doctor.severity.error"); }, chip: "bg-rose-50 text-rose-600", icon: "bg-rose-50 text-rose-500" },
  warning: { get label() { return t("doctor.severity.warning"); }, chip: "bg-amber-100 text-amber-700", icon: "bg-amber-50 text-amber-600" },
  notice: { get label() { return t("doctor.severity.notice"); }, chip: "bg-gray-100 text-gray-600", icon: "bg-gray-50 text-gray-500" },
};

/** How many are still unfixed and can be fixed by Sevof. */
const remainingOf = (g: SeoIssueGroup) => Math.max(0, (g.could_fix ?? 0) - (g.fix_statuses.applied ?? 0));

/** "20 images" / "3 pages" / "whole site" */
const amountOf = (g: SeoIssueGroup): { value: string; unit: string } => {
  if (g.images != null && g.images > 0) return { value: fa(g.images), unit: t("doctor.treat.unitImages") };
  if (g.site_level) return { value: "", unit: t("doctor.treat.unitSite") };
  return { value: fa(remainingOf(g)), unit: t("doctor.treat.unitPages") };
};

/**
 * "Treatment": the issues Sevof fixes by itself, each with its real count (pages or images),
 * severity and a checkbox; same style as Product Page SEO.
 */
const TreatmentList: React.FC<{
  data: SeoAuditResponse;
  busy: boolean;
  onTreat: (codes: string[], credit: number) => void;
  onOpenGroup: (code: string) => void;
  onConnect: () => void;
  onPlans: () => void;
}> = ({ data, busy, onTreat, onOpenGroup, onConnect, onPlans }) => {
  const order = { error: 0, warning: 1, notice: 2 } as Record<string, number>;
  const groups = useMemo(
    () => data.groups.filter((g) => remainingOf(g) > 0).sort((a, b) => order[a.severity] - order[b.severity] || remainingOf(b) - remainingOf(a)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data.groups],
  );
  const fixedCount = data.groups.reduce((n, g) => n + (g.fix_statuses.applied ?? 0), 0);
  const [selected, setSelected] = useState<Set<string>>(() => new Set(groups.map((g) => g.code)));
  const seen = useRef(new Set(groups.map((g) => g.code)));

  // New issue types (e.g. after a rescan) start selected; the user's earlier choices are kept
  useEffect(() => {
    setSelected((prev) => {
      const next = new Set<string>();
      for (const g of groups) {
        if (prev.has(g.code) || !seen.current.has(g.code)) next.add(g.code);
        seen.current.add(g.code);
      }
      return next;
    });
  }, [groups]);

  const chosen = groups.filter((g) => selected.has(g.code));
  const credit = chosen.reduce((sum, g) => sum + g.credit_per_fix * remainingOf(g), 0);
  const allSelected = groups.length > 0 && chosen.length === groups.length;
  const plan = data.plan;
  const isShopify = data.platform === "shopify";
  const needsPlugin = !data.connected || (!isShopify && (!!data.plugin.needs_update || data.plugin.outdated));
  const limited = !needsPlugin && data.can_fix && !!plan?.limited;

  const toggle = (code: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });

  if (groups.length === 0) {
    return (
      <section className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFEDFF] text-[#5B47FB]">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-black text-gray-900">{t("doctor.treat.allFixedTitle")}</h2>
          <p className="mt-1 text-xs leading-6 text-gray-500">{fixedCount > 0 ? t("doctor.treat.allFixedCount", { count: fixedCount }) : ""}{t("doctor.treat.allFixedRest")}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFEDFF] text-[#5B47FB]">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-black text-gray-900">{t("doctor.treat.title")}</h2>
          <p className="mt-1 text-xs leading-6 text-gray-500 sm:text-sm">
            {t("doctor.treat.intro")}
            {fixedCount > 0 && <span className="font-bold text-[#5B47FB]">{t("doctor.treat.fixedSoFar", { count: fixedCount })}</span>}
          </p>
        </div>
      </div>

      {needsPlugin && (
        <div className="mx-4 mt-4 flex flex-col gap-3 rounded-2xl border border-[#5B47FB]/20 bg-[#EFEDFF]/60 px-4 py-4 sm:mx-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5B47FB]/10 text-[#5B47FB]">
              <Package className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-black text-gray-900">
                {!data.connected ? (isShopify ? t("doctor.treat.connectShopify") : t("doctor.treat.connectWp")) : t("doctor.treat.update", { version: data.plugin.latest_version ?? data.plugin.min_version })}
              </div>
              <p className="mt-1 text-xs leading-6 text-gray-600">
                {isShopify ? t("doctor.treat.shopifyWhy") : t("doctor.treat.pluginWhy")}
                {data.connected && data.plugin.version && t("doctor.treat.currentVersion", { version: data.plugin.version })}
              </p>
            </div>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto">
            {!data.connected && (
              <button type="button" onClick={onConnect} className="flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#5B47FB] px-4 py-2.5 text-xs font-black text-white transition-colors hover:bg-[#4935E0]">
                {isShopify ? t("doctor.treat.connectApp") : t("doctor.treat.installConnect")}
              </button>
            )}
            {!isShopify && <a
              href={PLUGIN_URL}
              download
              className={
                data.connected
                  ? "flex items-center justify-center whitespace-nowrap rounded-lg bg-[#5B47FB] px-4 py-2.5 text-xs font-black text-white transition-colors hover:bg-[#4935E0]"
                  : "text-center text-xs font-bold text-[#5B47FB] hover:underline"
              }
            >
              {data.connected ? t("doctor.treat.downloadNew") : t("doctor.treat.downloadDirect")}
            </a>}
          </div>
        </div>
      )}

      {(plan?.already_fixed ?? 0) > 0 && (
        <p className="mx-4 mt-4 rounded-xl border border-[#5B47FB]/15 bg-[#EFEDFF]/40 px-4 py-3 text-xs leading-6 text-[#3B3F5C] sm:mx-5">
          <b className="text-[#5B47FB]">{t("doctor.treat.alreadyFixed", { count: plan!.already_fixed! })}</b>{t("doctor.treat.notRedone")}
          {isShopify ? t("doctor.treat.stillShopify") : t("doctor.treat.stillWp")}
        </p>
      )}

      {(limited || (!needsPlugin && !data.can_fix)) && (
        <div className="mx-4 mt-4 flex flex-col gap-3 rounded-2xl border border-[#B08D57]/30 bg-[#EDE3CF]/50 px-4 py-4 sm:mx-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#B08D57]/15 text-[#B08D57]">
              <Crown className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-black text-gray-900">
                {!data.can_fix ? t("doctor.treat.needsPlan") : t("doctor.treat.limited", { count: plan?.total ?? 0 })}
              </div>
              <p className="mt-1 text-xs leading-6 text-gray-600">
                {!data.can_fix
                  ? t("doctor.treat.freeFind")
                  : t("doctor.treat.creditsLeft", { left: fa(plan?.remaining_credit ?? 0), total: fa(plan?.total_possible ?? 0), need: fa(Math.ceil(plan?.credit_all ?? 0)) })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onPlans}
            className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r rtl:bg-gradient-to-l from-[#8B3F63] to-[#6E2E4E] px-4 py-2.5 text-xs font-black text-white transition-colors hover:from-[#7A3656] hover:to-[#5E2842] sm:w-auto"
          >
            <Crown className="h-3.5 w-3.5" />
            {t("doctor.treat.upgrade")}
          </button>
        </div>
      )}

      {/* Bulk selection bar */}
      <div className="mt-4 flex flex-col gap-3 border-y border-gray-100 bg-[#EFEDFF]/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={() => setSelected(allSelected ? new Set() : new Set(groups.map((g) => g.code)))}
            className="h-5 w-5 accent-[#5B47FB] sm:h-4 sm:w-4"
          />
          <span className="text-sm font-black text-gray-900">{t("doctor.treat.selectAll")}</span>
          <span className="whitespace-nowrap text-xs text-gray-500">
            {t("doctor.treat.selectedOf", { selected: fa(chosen.length), total: fa(groups.length) })}
          </span>
        </label>
        <button
          type="button"
          onClick={() => onTreat(chosen.map((g) => g.code), credit)}
          disabled={chosen.length === 0 || busy}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#5B47FB] px-5 py-3 text-sm font-black text-white shadow-sm transition-colors hover:bg-[#4935E0] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
        >
          <Sparkles className="h-4 w-4" />
          {t("doctor.treat.fixSelected")}
          {credit > 0 && !needsPlugin && <span className="text-[11px] font-bold opacity-80">{t("doctor.treat.aboutCredits", { count: fa(Math.ceil(credit)) })}</span>}
        </button>
      </div>

      {/* Long lists scroll inside the box */}
      <div className="max-h-[26rem] overflow-y-auto overscroll-contain [scrollbar-color:#C9D6D1_transparent] [scrollbar-width:thin]">
        <ul className="divide-y divide-gray-50">
        {groups.map((g) => {
          const Icon = ICON[g.code] ?? Wrench;
          const sev = SEVERITY_CHIP[g.severity];
          const amount = amountOf(g);
          const checked = selected.has(g.code);
          return (
            <li key={g.code} className="flex items-start gap-3 px-4 py-3.5 sm:items-center sm:px-5">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(g.code)}
                aria-label={t("doctor.treat.select", { title: g.title })}
                className="mt-2.5 h-5 w-5 shrink-0 cursor-pointer accent-[#5B47FB] sm:mt-0 sm:h-4 sm:w-4"
              />
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${sev.icon}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {amount.value && <span className="text-base font-black text-gray-900">{amount.value}</span>}
                    <span className="text-xs font-bold text-gray-500">{amount.unit}</span>
                    <span className="text-sm font-bold text-gray-900">{g.title}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold ${sev.chip}`}>
                      <AlertTriangle className="h-3 w-3" />
                      {sev.label}
                    </span>
                    <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${g.ai ? "bg-[#F3EFFB] text-[#4E3790]" : "bg-[#EFEDFF] text-[#5B47FB]"}`}>
                      {g.ai ? t("doctor.treat.aiWritten") : t("doctor.run.noAi")}
                    </span>
                    {(g.fix_statuses.applied ?? 0) > 0 && (
                      <span className="rounded-md bg-[#EFEDFF] px-2 py-0.5 text-[10px] font-bold text-[#5B47FB]">{t("doctor.treat.fixedN", { count: fa(g.fix_statuses.applied ?? 0) })}</span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenGroup(g.code)}
                  className="self-start whitespace-nowrap rounded-lg border border-[#5B47FB]/30 bg-[#EFEDFF] px-3 py-2 text-xs font-black text-[#5B47FB] transition-colors hover:bg-[#DCD7FF] sm:self-auto sm:py-1.5"
                >
                  {t("doctor.treat.view")}
                </button>
              </div>
            </li>
          );
        })}
        </ul>
      </div>
    </section>
  );
};

export default TreatmentList;
