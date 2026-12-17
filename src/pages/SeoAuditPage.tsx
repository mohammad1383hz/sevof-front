import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import type { SidebarView } from "../components/Sidebar";
import { RefreshCw } from "lucide-react";
import { fa } from "../components/dashboard/refreshLabels";
import {
  seoAuditService,
  type SeoAuditResponse,
  type SeoCategory,
  type SiteAuditIssue,
  type SeoAgentPlan,
  type SeoIssueGroup,
} from "../services/api";
import { formatRelative } from "../utils/dashboardFormat";
import { t, tMaybe } from "../i18n";
import ScanLive from "../components/seoAudit/ScanLive";
import ResultsOverview from "../components/seoAudit/ResultsOverview";
import AdvicePanel from "../components/seoAudit/AdvicePanel";
import DoctorHero from "../components/seoAudit/DoctorHero";
import AgentRunPanel, { AgentPlanDialog } from "../components/seoAudit/AgentRunPanel";
import FixExplainModal from "../components/seoAudit/FixExplainModal";
import PluginGateModal, { type GateMode } from "../components/seoAudit/PluginGateModal";
import RescanDialog from "../components/seoAudit/RescanDialog";
import ScanIntro from "../components/seoAudit/ScanIntro";
import { SEVERITY, Spinner, fileName, shortUrl } from "../components/seoAudit/shared";

const RUNNING = ["queued", "crawling", "analyzing"];
const BUSY = ["generating", "applying"];

/** Fixes whose text is written by AI (the answer is stored once and reused without credits) */
const AI_FIX_TYPES = ["meta_title", "meta_description", "image_alt", "site_identity"];

const FIX_LABELS = ["meta_title", "meta_description", "image_alt", "h1_demote", "arabic_chars", "image_dimensions"];
const fixLabel = (type: string) => (FIX_LABELS.includes(type) ? t(`doctor.fixLabel.${type}`) : "");

const Card: React.FC<{ children: React.ReactNode; tone?: "info" | "warn" }> = ({ children, tone = "info" }) => (
  <div
    className={`rounded-2xl border p-4 text-xs leading-6 sm:text-sm ${
      tone === "warn" ? "border-[#E3C4BC] bg-[#F7EEEA] text-[#7A2F27]" : "border-[#E4E5F0] bg-white text-[#3B3F5C]"
    }`}
  >
    {children}
  </div>
);

/** Readable details of an issue (each code has its own keys). */
const Details: React.FC<{ d: Record<string, any> | null }> = ({ d }) => {
  if (!d) return null;
  const rows: React.ReactNode[] = [];
  const list = (items: any[], render: (x: any) => React.ReactNode = (x) => x) => (
    <ul className="mt-1 space-y-0.5">
      {items.slice(0, 8).map((x, i) => (
        <li key={i} className="truncate" dir="ltr">
          {render(x)}
        </li>
      ))}
      {items.length > 8 && <li className="text-[#9A9DB8]">{t("doctor.details.more", { count: items.length - 8 })}</li>}
    </ul>
  );

  if (d.value) rows.push(<p key="v">{t("doctor.details.current", { value: d.value })}{d.length ? t("doctor.details.chars", { count: d.length }) : ""}</p>);
  if (d.words != null) rows.push(<p key="w">{t("doctor.details.words", { count: d.words })}</p>);
  if (d.status) rows.push(<p key="s">{t("doctor.details.status", { status: d.status })}</p>);
  if (d.ms) rows.push(<p key="ms">{t("doctor.details.time", { count: fa(Math.round(d.ms / 100) / 10) })}</p>);
  if (d.bytes) rows.push(<p key="b">{t("doctor.details.size", { count: fa(Math.round(d.bytes / 1024)) })}</p>);
  if (d.depth) rows.push(<p key="dp">{t("doctor.details.depth", { count: d.depth })}</p>);
  if (d.canonical) rows.push(<p key="c" className="truncate" dir="ltr">canonical: {d.canonical}</p>);
  if (d.final_url) rows.push(<p key="f" className="truncate">{t("doctor.details.final")} <span dir="ltr">{shortUrl(d.final_url)}</span></p>);
  if (d.robots) rows.push(<p key="r" dir="ltr">{d.robots}</p>);
  if (Array.isArray(d.problems)) rows.push(<p key="p">{d.problems.join(", ")}</p>);
  if (Array.isArray(d.fields)) rows.push(<p key="fl">{t("doctor.details.in", { fields: d.fields.map((f: string) => ({ title: t("doctor.details.fieldTitle"), meta_description: t("doctor.details.fieldDescription"), headings: t("doctor.details.fieldHeadings") } as Record<string, string>)[f] || f).join(", ") })}</p>);
  if (Array.isArray(d.missing) && d.missing.length) rows.push(<p key="m">{t("doctor.details.missing")} <span dir="ltr">{d.missing.join(", ")}</span></p>);
  if (Array.isArray(d.types)) rows.push(<p key="t" dir="ltr">{d.types.join(", ")}</p>);
  if (Array.isArray(d.levels)) rows.push(<p key="lv">{d.levels.join(", ")}</p>);
  if (Array.isArray(d.skips)) rows.push(<div key="sk">{list(d.skips)}</div>);
  if (Array.isArray(d.values)) rows.push(<div key="vs">{list(d.values)}</div>);
  if (Array.isArray(d.errors)) rows.push(<div key="e">{list(d.errors)}</div>);
  if (Array.isArray(d.chain)) rows.push(<div key="ch">{t("doctor.details.chain")} {list(d.chain, (x) => `${x.status} → ${shortUrl(x.url)}`)}</div>);
  if (Array.isArray(d.images)) rows.push(<div key="i">{list(d.images, (x) => (typeof x === "string" ? fileName(x) : `${fileName(x.src)} — ${typeof x.value === "number" ? `${fa(Math.round(x.value / 1024))}KB` : x.value}`))}</div>);
  if (Array.isArray(d.resources)) rows.push(<div key="res">{list(d.resources)}</div>);
  if (Array.isArray(d.links)) rows.push(<div key="l">{list(d.links)}</div>);
  if (Array.isArray(d.same_as) && d.same_as.length) rows.push(<div key="sa">{t("doctor.details.sameAs")} {list(d.same_as, shortUrl)}</div>);
  if (Array.isArray(d.linked_from) && d.linked_from.length) rows.push(<div key="lf">{t("doctor.details.linkedFrom")} {list(d.linked_from, shortUrl)}</div>);

  return rows.length ? <div className="mt-1 space-y-0.5 text-[11px] leading-5 text-[#7D819F]">{rows}</div> : null;
};

/**
 * "SEO Doctor": a full, free site scan with issues in 5 categories and a health score;
 * single or bulk fixes (AI or automatic) with preview, editing and undo. Fixing uses credits.
 */
const SeoAuditPage: React.FC = () => {
  const { siteId } = useParams<{ siteId: string }>();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<SidebarView>("seo-audit");
  const [data, setData] = useState<SeoAuditResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<{ text: string; plan?: boolean } | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [category, setCategory] = useState<SeoCategory | "all">("all");
  const [openCode, setOpenCode] = useState<string | null>(null);
  const [issues, setIssues] = useState<SiteAuditIssue[]>([]);
  const [issuesPage, setIssuesPage] = useState({ current: 1, last: 1, total: 0 });
  const [edits, setEdits] = useState<Record<number, string>>({});
  // Issues ticked for treatment and their confirmation plan
  const [treatment, setTreatment] = useState<{ codes: string[]; plan: SeoAgentPlan } | null>(null);
  // Before treatment: connect/update the plugin or app, or get a plan
  const [gate, setGate] = useState<GateMode | null>(null);
  // When nothing is left to fix automatically (not because of the plugin)
  const [notice, setNotice] = useState<string | null>(null);
  // "Scan again": the scan-size dialog
  const [rescan, setRescan] = useState(false);
  // Before each fix, a dialog explaining the problem and exactly what Sevof will do
  const [explain, setExplain] = useState<{ group: SeoIssueGroup; issue: SiteAuditIssue | null; count: number } | null>(null);
  const [dismissedAgent, setDismissedAgent] = useState<number | null>(null);

  const load = useCallback(async () => {
    if (!siteId) return;
    const res = await seoAuditService.show(siteId);
    if (res.success && res.data) {
      setData(res.data.data);
      setError(null);
    } else {
      setError(res.message || t("doctor.page.loadFailed"));
    }
    setLoading(false);
  }, [siteId]);

  const loadIssues = useCallback(
    async (code: string, page = 1) => {
      if (!siteId) return;
      const res = await seoAuditService.issues(siteId, code, page);
      if (res.success && res.data) {
        setIssues(res.data.data);
        setIssuesPage({ current: res.data.meta.current_page, last: res.data.meta.last_page, total: res.data.meta.total });
      }
    },
    [siteId],
  );

  useEffect(() => {
    load();
  }, [load]);

  // A plugin updated inside WordPress looked outdated until the next ping; read the live version from the site
  const pluginNeedsUpdate = async (): Promise<boolean> => {
    const res = await seoAuditService.pluginRefresh(siteId!);
    if (!res.success || !res.data) return true;
    const fresh = res.data.data;
    setData((d) => (d ? { ...d, plugin: { ...d.plugin, version: fresh.version, outdated: fresh.outdated, needs_update: fresh.needs_update } } : d));
    return fresh.outdated || fresh.needs_update;
  };
  const pluginChecked = useRef(false);
  useEffect(() => {
    if (!data || pluginChecked.current || !data.connected || data.platform === "shopify" || !(data.plugin.outdated || data.plugin.needs_update)) return;
    pluginChecked.current = true;
    pluginNeedsUpdate();
  }, [data]);

  useEffect(() => {
    if (openCode) loadIssues(openCode, 1);
    else setIssues([]);
  }, [openCode, loadIssues]);

  const running = !!data?.audit && RUNNING.includes(data.audit.status);
  const fixing = !!data?.groups.some((g) => BUSY.some((s) => (g.fix_statuses[s as keyof typeof g.fix_statuses] ?? 0) > 0)) || issues.some((i) => (i.fix && BUSY.includes(i.fix.status)) || i.advice?.status === "generating");
  const agent = data?.autofix ?? null;
  const agentWorking = !!agent && ["running", "verifying", "reverting"].includes(agent.status);
  // The agent result shows only next to its own scan (or its verification scan) and can be dismissed
  const showAgent = !!agent && (agentWorking || (dismissedAgent !== agent.audit_id && agent.status !== "reverted" && (agent.audit_id === data?.audit?.id || agent.verify_audit_id === data?.audit?.id)));

  useEffect(() => {
    if (!running && !fixing && !agentWorking) return;
    const timer = setInterval(() => {
      load();
      if (openCode) loadIssues(openCode, issuesPage.current);
    }, running || agentWorking ? 2000 : 3000);
    return () => clearInterval(timer);
  }, [running, fixing, agentWorking, load, loadIssues, openCode, issuesPage.current]);

  const run = async (key: string, action: () => Promise<{ success: boolean; message?: string; status?: number }>) => {
    setBusyKey(key);
    setActionError(null);
    try {
      const res = await action();
      if (!res.success) {
        setActionError({ text: res.message || t("doctor.page.failed"), plan: res.status === 402 });
      }
      await load();
      if (openCode) await loadIssues(openCode, issuesPage.current);
    } finally {
      setBusyKey(null);
    }
  };

  // Without a size: reuse the previous scan size (rescan), otherwise the server default (quick)
  const startScan = (pages?: number) => run("scan", () => seoAuditService.start(siteId!, pages ?? data?.audit?.max_pages));

  // "Start treatment": first clear anything that blocks the AI (plugin, update, credits), then the plan
  const startTreatment = async (codes: string[], credit: number) => {
    if (!data) return;
    const plan = data.plan;
    if (!data.connected) return setGate("connect");
    if (data.platform !== "shopify" && (data.plugin.outdated || data.plugin.needs_update) && (await pluginNeedsUpdate())) return setGate("update");
    if (!data.can_fix) return setGate("plan");
    if ((plan?.total ?? 0) === 0) {
      if ((plan?.total_possible ?? 0) > 0) return setGate("plan");
      // The connection is fine: there is simply nothing left to fix automatically
      return setNotice(
        (plan?.already_fixed ?? 0) > 0
          ? t("doctor.page.nothingLeftFixed", { count: plan?.already_fixed ?? 0 })
          : t("doctor.page.nothingLeft")
      );
    }

    // Build the confirmation plan from the issues the user ticked
    const chosen = data.groups.filter((g) => codes.includes(g.code));
    const steps = chosen.map((g) => {
      const count = Math.max(0, (g.could_fix ?? 0) - (g.fix_statuses.applied ?? 0));
      const what = g.images ? `${fa(g.images)} ${t("doctor.treat.unitImages")}` : g.site_level ? t("doctor.treat.unitSite") : `${fa(count)} ${t("doctor.treat.unitPages")}`;
      return { type: g.code, title: `${what} · ${g.title}`, count, ai: g.ai, credit: g.credit_per_fix * count };
    });
    setTreatment({
      codes,
      plan: { ...(plan as SeoAgentPlan), steps, total: steps.reduce((n, s) => n + s.count, 0), credit, manual: 0 },
    });
  };
  const audit = data?.audit ?? null;
  const groups = (data?.groups ?? []).filter((g) => category === "all" || g.category === category);
  const SEVERITY_WEIGHT = { error: 10, warning: 4, notice: 1 };
  // The three issues whose fix has the biggest effect on the score
  const priorities = [...(data?.groups ?? [])].sort((a, b) => SEVERITY_WEIGHT[b.severity] * b.count - SEVERITY_WEIGHT[a.severity] * a.count).slice(0, 3);

  const renderFix = (issue: SiteAuditIssue, group: SeoIssueGroup) => {
    const f = issue.fix;
    const k = `issue-${issue.id}`;

    if (issue.fix_via === "product_seo") {
      return (
        <button type="button" onClick={() => navigate(`/sites/${siteId}/page-product-seo`)} className="rounded-lg border border-[#E4E5F0] px-3 py-1.5 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]">
          {t("doctor.page.fixInPps")}
        </button>
      );
    }

    if (f && BUSY.includes(f.status)) {
      return (
        <span className="inline-flex items-center gap-2 text-[11px] font-bold text-[#4935E0]">
          <Spinner /> {f.status === "generating" ? t("doctor.page.preparing") : t("doctor.page.saving")}
        </span>
      );
    }

    if (f?.status === "ready") {
      const p = f.proposal || {};
      const isMeta = f.type === "meta_title" || f.type === "meta_description";
      const value = edits[issue.id] ?? p.value ?? "";
      const max = f.type === "meta_title" ? 60 : 160;
      return (
        <div className="w-full space-y-2 rounded-xl border border-[#5B47FB]/25 bg-[#EFEDFF]/30 p-3">
          <p className="text-[11px] font-bold text-[#4935E0]">
            {t("doctor.page.suggestion", { label: fixLabel(f.type || "") })}
            {p.reused && <span className="ms-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-normal text-[#5B47FB]">{t("doctor.page.reused")}</span>}
          </p>
          {isMeta && (
            <>
              {p.before && <p className="text-[11px] text-[#9A9DB8] line-through">{p.before}</p>}
              <textarea
                value={value}
                onChange={(e) => setEdits((s) => ({ ...s, [issue.id]: e.target.value }))}
                rows={f.type === "meta_title" ? 1 : 3}
                className="w-full rounded-lg border border-[#E4E5F0] bg-white p-2 text-xs leading-6 text-[#0D0F23] focus:border-[#5B47FB] focus:outline-none"
                aria-label={t("doctor.page.editAria")}
              />
              <p className={`text-[10px] ${value.length > max ? "text-[#B3453A]" : "text-[#9A9DB8]"}`}>
                {t("doctor.page.charCount", { count: fa(value.length), max: fa(max) })}
              </p>
            </>
          )}
          {f.type === "image_alt" && (
            <ul className="space-y-1 text-[11px]">
              {(p.alts || []).map((a: any) => (
                <li key={a.key} className="flex gap-2">
                  <span className="max-w-[40%] shrink-0 truncate text-[#9A9DB8]" dir="ltr">{fileName(a.src)}</span>
                  <span className="text-[#0D0F23]">{a.alt}</span>
                </li>
              ))}
            </ul>
          )}
          {f.type === "h1_demote" && <p className="text-[11px]">{t("doctor.page.h1Note", { count: p.count ?? 0 })}</p>}
          {f.type === "arabic_chars" && <p className="text-[11px]">{t("doctor.page.arabicNote", { count: fa(p.count ?? 0), meta: Object.keys(p.meta || {}).length ? t("doctor.page.arabicMeta") : "" })}</p>}
          {f.type === "image_dimensions" && (
            <ul className="space-y-0.5 text-[11px]">
              {(p.dimensions || []).map((d: any) => (
                <li key={d.key} dir="ltr" className="truncate">
                  {fileName(d.src)} — {d.width}×{d.height}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busyKey === k || (isMeta && !value.trim())}
              onClick={() => run(k, () => seoAuditService.apply(siteId!, [issue.id], isMeta && edits[issue.id] !== undefined ? value : undefined))}
              className="rounded-lg bg-[#5B47FB] px-3 py-1.5 text-[11px] font-black text-white hover:bg-[#4935E0] disabled:opacity-60"
            >
              {t("doctor.page.apply")}
            </button>
            <button
              type="button"
              disabled={busyKey === k}
              onClick={() => run(k, () => seoAuditService.discard(siteId!, issue.id))}
              className="rounded-lg border border-[#E4E5F0] bg-white px-3 py-1.5 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]"
            >
              {t("doctor.page.dismiss")}
            </button>
            {AI_FIX_TYPES.includes(f.type || "") && (
              <button
                type="button"
                disabled={busyKey === k}
                onClick={() => run(k, () => seoAuditService.fix(siteId!, { issue_ids: [issue.id], fresh: true }))}
                className="rounded-lg border border-[#6B4FB3]/30 bg-[#F3EFFB] px-3 py-1.5 text-[11px] font-bold text-[#4E3790] hover:bg-[#E9E2F8]"
              >
                {t("doctor.page.regenerate")}
              </button>
            )}
          </div>
        </div>
      );
    }

    if (f?.status === "applied") {
      return (
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="font-bold text-[#5B47FB]">
            ✓ {f.covered_by ? t("doctor.page.coveredBy") : t("doctor.page.applied")}
            {f.fixed_at ? ` (${formatRelative(f.fixed_at)})` : ""}
          </span>
          {f.can_revert && (
            <button type="button" disabled={busyKey === k} onClick={() => run(k, () => seoAuditService.revert(siteId!, issue.id))} className="font-bold text-[#3B3F5C] underline">
              {t("doctor.page.revert")}
            </button>
          )}
          {f.error && <span className="text-[#B3453A]">{f.error}</span>}
        </div>
      );
    }

    if (issue.fix_via === "wp_post" || issue.fix_via === "site" || issue.fix_via === "site_meta") {
      return (
        <div className="space-y-1">
          {f?.error && <p className="text-[11px] text-[#B3453A]">{f.error}</p>}
          {f?.status === "reverted" && <p className="text-[11px] text-[#9A9DB8]">{t("doctor.page.reverted")}</p>}
          <button
            type="button"
            disabled={busyKey === k}
            onClick={() => setExplain({ group, issue, count: 1 })}
            className="rounded-lg bg-[#5B47FB] px-3 py-1.5 text-[11px] font-black text-white hover:bg-[#4935E0] disabled:opacity-60"
          >
            {f?.status === "failed" ? t("doctor.page.retry") : group.ai ? t("doctor.page.fixAi") : t("doctor.page.fixAuto")}
            {group.ai && group.credit_per_fix > 0 && <span className="block text-[10px] font-normal opacity-80">{t("doctor.page.aboutCredits", { count: fa(group.credit_per_fix) })}</span>}
          </button>
        </div>
      );
    }

    return issue.not_fixable_reason ? <p className="max-w-xs text-[11px] leading-5 text-[#9A9DB8]">{issue.not_fixable_reason}</p> : null;
  };

  const renderGroup = (g: SeoIssueGroup) => {
    const open = openCode === g.code;
    const ready = g.fix_statuses.ready ?? 0;
    const applied = g.fix_statuses.applied ?? 0;
    const pendingFix = Math.max(0, g.fixable - ready - applied - (g.fix_statuses.generating ?? 0) - (g.fix_statuses.applying ?? 0));
    // Issues Sevof can fix but that are waiting for the plugin/app to be connected or updated
    // With an up-to-date connection, this gap means those items can't be fixed from here (theme, page builder), not that they wait for the plugin
    const pluginBlocks = !data?.connected || !!data?.plugin.needs_update || !!data?.plugin.outdated;
    const waiting = pluginBlocks ? Math.max(0, (g.could_fix ?? 0) - g.fixable - applied) : 0;
    const s = SEVERITY[g.severity];

    return (
      <div key={g.code} id={`group-${g.code}`} className="scroll-mt-4 rounded-2xl border border-[#E4E5F0] bg-white">
        <button type="button" onClick={() => setOpenCode(open ? null : g.code)} aria-expanded={open} className="flex w-full items-start gap-3 p-3 text-right sm:p-4">
          <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${s.dot}`} aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black text-[#0D0F23] sm:text-sm">{g.title}</span>
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${s.badge}`}>{s.label}</span>
              {applied > 0 && <span className="rounded-full bg-[#EFEDFF] px-2 py-0.5 text-[10px] font-bold text-[#4935E0]">{t("doctor.page.fixedBadge", { count: fa(applied) })}</span>}
            </span>
            <span className="mt-0.5 block text-[11px] leading-5 text-[#7D819F]">{g.description}</span>
          </span>
          <span className="shrink-0 text-end">
            <span className="block text-base font-black text-[#0D0F23]">{fa(g.count)}</span>
            <span className="block text-[10px] text-[#9A9DB8]">{g.site_level ? t("doctor.page.unitItems") : t("doctor.page.unitPages")}</span>
          </span>
        </button>

        {(pendingFix > 0 || ready > 0 || g.via_product_seo > 0 || waiting > 0 || (!g.fix && g.how)) && (
          <div className="flex flex-wrap items-center gap-2 border-t border-[#F3F2FB] px-3 py-2.5 sm:px-4">
            {pendingFix > 0 && (
              <button
                type="button"
                disabled={busyKey === `group-${g.code}`}
                onClick={() => setExplain({ group: g, issue: null, count: pendingFix })}
                className="rounded-xl bg-[#5B47FB] px-3.5 py-2 text-[11px] font-black text-white hover:bg-[#4935E0] disabled:opacity-60 sm:text-xs"
              >
                {g.ai ? t("doctor.page.bulkAi", { count: pendingFix }) : t("doctor.page.bulkAuto", { count: pendingFix })}
                {g.ai && g.credit_per_fix > 0 && <span className="block text-[10px] font-normal opacity-80">{t("doctor.page.bulkCredits", { count: fa(Math.ceil(g.credit_per_fix * pendingFix)) })}</span>}
              </button>
            )}
            {ready > 0 && (
              <button
                type="button"
                disabled={busyKey === `apply-${g.code}`}
                onClick={async () => {
                  setBusyKey(`apply-${g.code}`);
                  const res = await seoAuditService.issues(siteId!, g.code, 1);
                  const ids: number[] = [];
                  for (let p = 1, last = 1; p <= last; p++) {
                    const page = p === 1 ? res : await seoAuditService.issues(siteId!, g.code, p);
                    if (!page.success || !page.data) break;
                    last = page.data.meta.last_page;
                    page.data.data.forEach((i) => i.fix?.status === "ready" && ids.push(i.id));
                  }
                  await run(`apply-${g.code}`, () => seoAuditService.apply(siteId!, ids));
                }}
                className="rounded-xl border border-[#5B47FB] px-3.5 py-2 text-[11px] font-black text-[#4935E0] hover:bg-[#EFEDFF] disabled:opacity-60 sm:text-xs"
              >
                {t("doctor.page.applyReady", { count: ready })}
              </button>
            )}
            {g.via_product_seo > 0 && (
              <button type="button" onClick={() => navigate(`/sites/${siteId}/page-product-seo`)} className="rounded-xl border border-[#E4E5F0] px-3.5 py-2 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB] sm:text-xs">
                {t("doctor.page.viaPps", { count: g.via_product_seo })}
              </button>
            )}
            {waiting > 0 && (
              <button
                type="button"
                onClick={() => setGate(!data?.connected ? "connect" : "update")}
                className="rounded-xl border border-[#6B4FB3]/30 bg-[#F3EFFB] px-3.5 py-2 text-[11px] font-black text-[#4E3790] hover:bg-[#E9E2F8] sm:text-xs"
              >
                {t("doctor.page.waiting", { count: waiting })}
                <span className="block text-[10px] font-normal opacity-80">{!data?.connected ? (data?.platform === "shopify" ? t("doctor.page.connectShopifyFirst") : t("doctor.page.connectFirst")) : t("doctor.page.updateFirst")}</span>
              </button>
            )}
            {!g.fix && g.how && <p className="text-[11px] leading-5 text-[#3B3F5C]">{t("doctor.page.how", { how: g.how })}</p>}
          </div>
        )}

        {open && (
          <div className="space-y-2 border-t border-[#F3F2FB] p-3 sm:p-4">
            {issues.length === 0 && <div className="h-12 animate-pulse rounded-xl bg-[#F3F2FB] motion-reduce:animate-none" aria-busy="true" />}
            {issues.map((issue) => (
              <div key={issue.id} className="flex flex-col gap-2 rounded-xl bg-[#FAFAFE] p-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  {issue.url ? (
                    <a href={issue.url} target="_blank" rel="noreferrer" className="block truncate text-xs font-bold text-[#0D0F23] hover:underline" dir="ltr">
                      {shortUrl(issue.url)}
                    </a>
                  ) : (
                    <p className="text-xs font-bold text-[#0D0F23]">{t("doctor.page.wholeSite")}</p>
                  )}
                  {issue.page_title && <p className="truncate text-[11px] text-[#9A9DB8]">{issue.page_title}</p>}
                  <Details d={issue.details} />
                </div>
                <div className="flex shrink-0 flex-col items-start gap-2 sm:max-w-[55%] sm:items-end">
                  {renderFix(issue, g)}
                </div>
                <div className="w-full sm:basis-full">
                  <AdvicePanel
                    advice={issue.advice}
                    credit={data?.advice_credit ?? 0}
                    busy={busyKey === `advice-${issue.id}`}
                    onRequest={() => run(`advice-${issue.id}`, () => seoAuditService.advice(siteId!, issue.id))}
                  />
                </div>
              </div>
            ))}
            {issuesPage.last > 1 && (
              <div className="flex items-center justify-center gap-3 pt-1 text-[11px]">
                <button type="button" disabled={issuesPage.current <= 1} onClick={() => loadIssues(g.code, issuesPage.current - 1)} className="font-bold disabled:opacity-40">
                  {t("doctor.page.prev")}
                </button>
                <span>
                  {t("doctor.page.pageOf", { current: fa(issuesPage.current), last: fa(issuesPage.last) })}
                </span>
                <button type="button" disabled={issuesPage.current >= issuesPage.last} onClick={() => loadIssues(g.code, issuesPage.current + 1)} className="font-bold disabled:opacity-40">
                  {t("doctor.page.next")}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <Layout activeView={activeView} onChangeView={setActiveView} siteId={siteId}>
      <div className="mx-auto max-w-6xl space-y-3 p-3 sm:space-y-4 sm:p-4 lg:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-[#0D0F23] sm:text-xl">{t("doctor.page.title")}</h1>
            <p className="mt-0.5 text-xs leading-6 text-[#9A9DB8]">{t("doctor.page.subtitle")}</p>
          </div>
          {audit && !running && (
            <button
              type="button"
              disabled={busyKey === "scan"}
              onClick={() => setRescan(true)}
              aria-haspopup="dialog"
              className="group flex shrink-0 items-center gap-2 rounded-xl border border-[#5B47FB]/20 bg-white px-3 py-2 text-start shadow-sm transition hover:border-[#5B47FB]/50 hover:bg-[#EFEDFF]/40 disabled:opacity-60"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFEDFF] text-[#4935E0]">
                <RefreshCw className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs font-black text-[#4935E0]">{t("doctor.page.rescan")}</span>
                <span className="block text-[10px] text-[#7D819F]">
                  {t("doctor.page.pagesShort", { count: audit.max_pages })}{audit.finished_at ? ` · ${formatRelative(audit.finished_at)}` : ""}
                </span>
              </span>
            </button>
          )}
        </div>

        {actionError && (
          <div role="alert" className="flex items-start justify-between gap-2 rounded-xl border border-[#E3C4BC] bg-[#F7EEEA] p-2.5 text-[11px] text-[#B3453A] sm:text-xs">
            <span>
              {actionError.text}
              {actionError.plan && (
                <button type="button" onClick={() => navigate("/subscription")} className="ms-2 font-black underline">
                  {t("doctor.page.buyPlan")}
                </button>
              )}
            </span>
            <button type="button" onClick={() => setActionError(null)} className="shrink-0 font-bold" aria-label={t("doctor.page.closeMessage")}>
              ×
            </button>
          </div>
        )}

        {loading && <div className="h-40 animate-pulse rounded-2xl bg-[#F3F2FB] motion-reduce:animate-none" aria-busy="true" aria-label={t("doctor.page.loading")} />}

        {!loading && error && (
          <Card tone="warn">
            {error}{" "}
            <button type="button" onClick={load} className="font-bold underline">
              {t("doctor.page.retry")}
            </button>
          </Card>
        )}

        {!loading && data && !audit && (
          <ScanIntro domain={data.domain} sizes={data.scan?.sizes} minPages={data.scan?.min_pages} userMaxPages={data.scan?.user_max_pages} maxPages={data.scan?.max_pages} busy={busyKey === "scan"} onStart={startScan} onPlans={() => navigate("/subscription")} />
        )}

        {!loading && agent && showAgent && (
          <AgentRunPanel
            run={agent}
            busy={busyKey === "agent-revert"}
            onRevert={() => run("agent-revert", () => seoAuditService.autofixRevert(siteId!, agent.audit_id))}
            onStop={() => run("agent-stop", () => seoAuditService.autofixStop(siteId!, agent.audit_id))}
            onPlans={() => navigate("/subscription")}
            onDismiss={agentWorking ? undefined : () => setDismissedAgent(agent.audit_id)}
          />
        )}

        {!loading && audit && running && (
          <ScanLive audit={audit} stopping={busyKey === "stop"} onStop={() => run("stop", () => seoAuditService.stop(siteId!))} />
        )}

        {!loading && (audit?.status === "failed" || (data?.last_failed && !running)) && (
          <Card tone="warn">
            {data?.last_failed ? t("doctor.page.lastFailed") : t("doctor.page.scanFailed")}: {data?.last_failed?.error ?? audit?.error}{" "}
            <button type="button" onClick={() => setRescan(true)} className="font-bold underline">
              {t("doctor.page.rescan")}
            </button>
          </Card>
        )}

        {!loading && data && audit?.status === "done" && audit.score != null && !agentWorking && (
          <DoctorHero
            audit={audit}
            data={data}
            busy={busyKey === "agent"}
            onTreat={startTreatment}
            onOpenGroup={(code) => {
              setCategory("all");
              setOpenCode(code);
              setTimeout(() => document.getElementById(`group-${code}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
            }}
            onConnect={() => navigate(`/sites/${siteId}/dashboard`)}
            onScan={startScan}
            onPlans={() => navigate("/subscription")}
            onShowDetails={() => document.getElementById("seo-details")?.scrollIntoView({ behavior: "smooth", block: "start" })}
          />
        )}

        {rescan && data && (
          <RescanDialog
            domain={data.domain}
            sizes={data.scan?.sizes ?? [{ pages: 20, allowed: true }]}
            minPages={data.scan?.min_pages}
            userMaxPages={data.scan?.user_max_pages}
            maxPages={data.scan?.max_pages}
            lastPages={audit?.max_pages}
            busy={busyKey === "scan"}
            onStart={(pages) => {
              setRescan(false);
              startScan(pages);
            }}
            onPlans={() => navigate("/subscription")}
            onClose={() => setRescan(false)}
          />
        )}

        {notice && (
          <div role="status" className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-lg items-start gap-3 rounded-2xl border border-[#5B47FB]/25 bg-white p-4 text-xs leading-6 text-[#0D0F23] shadow-lg">
            <p className="flex-1">{notice}</p>
            <button type="button" onClick={() => setNotice(null)} className="shrink-0 font-bold text-[#5B47FB]" aria-label={t("doctor.page.close")}>
              {t("doctor.page.ok")}
            </button>
          </div>
        )}

        {gate && data && (
          <PluginGateModal
            mode={gate}
            potential={data.plan?.potential ?? 0}
            currentVersion={data.plugin.version}
            requiredVersion={data.plugin.latest_version ?? data.plugin.min_version}
            onConnect={() => navigate(`/sites/${siteId}/dashboard`)}
            onPlans={() => navigate("/subscription")}
            onClose={() => setGate(null)}
          />
        )}

        {treatment && (
          <AgentPlanDialog
            plan={treatment.plan}
            busy={busyKey === "agent"}
            onClose={() => setTreatment(null)}
            onConfirm={async () => {
              await run("agent", () => seoAuditService.autofix(siteId!, treatment.codes));
              setTreatment(null);
              setDismissedAgent(null);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {explain && (
          <FixExplainModal
            group={explain.group}
            issue={explain.issue}
            count={explain.count}
            details={explain.issue ? <Details d={explain.issue.details} /> : null}
            busy={busyKey === "explain"}
            onClose={() => setExplain(null)}
            onConfirm={async () => {
              const target = explain;
              await run("explain", () => seoAuditService.fix(siteId!, target.issue ? { issue_ids: [target.issue.id] } : { code: target.group.code }));
              setExplain(null);
              if (!target.issue) setOpenCode(target.group.code);
            }}
          />
        )}

        {!loading && data && audit?.status === "done" && audit.score != null && (
          <>
            <div id="seo-details" className="scroll-mt-4" />
            <ResultsOverview audit={audit} data={data} category={category} onCategory={setCategory} />

            {priorities.length > 0 && (
              <div className="rounded-2xl border border-[#5B47FB]/25 bg-gradient-to-r rtl:bg-gradient-to-l from-[#EFEDFF]/60 to-white p-4">
                <p className="text-xs font-black text-[#4935E0]">{t("doctor.page.startHere")}</p>
                <ol className="mt-2 grid gap-2 sm:grid-cols-3">
                  {priorities.map((g, i) => (
                    <li key={g.code}>
                      <button
                        type="button"
                        onClick={() => {
                          setCategory("all");
                          setOpenCode(g.code);
                          setTimeout(() => document.getElementById(`group-${g.code}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
                        }}
                        className="flex w-full items-start gap-2 rounded-xl border border-[#E4E5F0] bg-white p-2.5 text-right hover:border-[#5B47FB]/50"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5B47FB] text-[10px] font-black text-white">{fa(i + 1)}</span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-bold text-[#0D0F23]">{g.title}</span>
                          <span className={`text-[10px] font-bold ${SEVERITY[g.severity].text}`}>
                            {fa(g.count)} {g.site_level ? t("doctor.page.unitItems") : t("doctor.page.unitPages")} · {g.fixable > 0 ? (g.ai ? t("doctor.page.fixAi") : t("doctor.page.fixAuto")) : t("doctor.page.guide")}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <p className="pt-1 text-xs font-black text-[#0D0F23]">
              {category === "all" ? t("doctor.page.allIssues") : tMaybe(`doctor.category.${category}`, data.categories[category])} <span className="font-normal text-[#9A9DB8]">{t("doctor.page.byImportance")}</span>
            </p>

            {groups.length === 0 ? (
              <Card>{t("doctor.page.noneInCategory")}</Card>
            ) : (
              <div className="space-y-2">{groups.map(renderGroup)}</div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default SeoAuditPage;
