import React, { useEffect } from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoIssueGroup, SiteAuditIssue } from "../../services/api";
import { SEVERITY, shortUrl } from "./shared";
import { t } from "../../i18n";

/** What Sevof does for each fix type, in plain words. */
const FIX_TYPES = ["meta_title", "meta_description", "image_alt", "h1_demote", "arabic_chars", "image_dimensions", "site_visibility", "seo_essentials", "site_identity"];
const whatWeDo = (fix: string | null | undefined) => (fix && FIX_TYPES.includes(fix) ? t(`doctor.whatWeDo.${fix}`) : null);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <p className="mb-1 text-[11px] font-black text-[#0D0F23]">{title}</p>
    <div className="text-xs leading-6 text-[#3B3F5C]">{children}</div>
  </div>
);

/** Before each fix: what the issue is, why it matters, exactly what changes and how many credits it takes. */
const FixExplainModal: React.FC<{
  group: SeoIssueGroup;
  issue?: SiteAuditIssue | null;
  count: number;
  details?: React.ReactNode;
  busy: boolean;
  onConfirm: () => void;
  onClose: () => void;
}> = ({ group, issue, count, details, busy, onConfirm, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const s = SEVERITY[group.severity];
  const credit = group.ai ? Math.ceil(group.credit_per_fix * count * 10) / 10 : 0;
  const siteWide = group.fix === "site_visibility" || group.fix === "seo_essentials" || group.fix === "site_identity";

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-3 sm:items-center" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="fix-explain-title" className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="border-b border-[#F3F2FB] p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${s.badge}`}>{s.label}</span>
              <p id="fix-explain-title" className="mt-1.5 text-sm font-black text-[#0D0F23]">
                {group.title}
              </p>
              <p className="mt-0.5 text-[11px] text-[#9A9DB8]">
                {issue ? (issue.url ? <span dir="ltr">{shortUrl(issue.url)}</span> : t("doctor.wholeSite")) : t("doctor.fix.affected", { count: fa(count), unit: group.site_level ? t("doctor.fix.items") : t("doctor.fix.pagesUnit") })}
              </p>
            </div>
            <button type="button" onClick={onClose} className="text-xl leading-none text-[#9A9DB8] hover:text-[#0D0F23]" aria-label={t("doctor.fix.close")}>
              ×
            </button>
          </div>
        </div>

        <div className="space-y-4 overflow-auto p-4">
          <Section title={t("doctor.fix.what")}>{group.description}</Section>

          {issue && details && (
            <Section title={t("doctor.fix.seen")}>
              <div className="rounded-xl bg-[#FAFAFE] p-2.5">{details}</div>
            </Section>
          )}

          <Section title={group.ai ? t("doctor.fix.weDoAi") : t("doctor.fix.weDo")}>{whatWeDo(group.fix) ?? group.how}</Section>

          <div className="rounded-xl border border-[#5B47FB]/20 bg-[#EFEDFF]/40 p-3 text-[11px] leading-6 text-[#4935E0]">
            {issue || siteWide ? (
              <>{t("doctor.fix.reviewSingle")}</>
            ) : (
              <>{t("doctor.fix.reviewBulk", { count: fa(count) })}</>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-[#F3F2FB] p-4">
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="flex-1 rounded-2xl bg-gradient-to-r rtl:bg-gradient-to-l from-[#6B4FB3] to-[#5B47FB] px-4 py-3 text-sm font-black text-white shadow-lg shadow-[#6B4FB3]/20 transition hover:brightness-110 disabled:opacity-60"
          >
            {busy ? t("doctor.fix.starting") : group.ai ? t("doctor.fix.buildAi") : t("doctor.fix.start")}
            {credit > 0 && <span className="block text-[10px] font-normal opacity-85">{t("doctor.fix.cost", { credits: fa(credit) })}</span>}
          </button>
          <button type="button" onClick={onClose} className="rounded-2xl border border-[#E4E5F0] px-4 py-3 text-xs font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]">
            {t("doctor.fix.cancel")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FixExplainModal;
