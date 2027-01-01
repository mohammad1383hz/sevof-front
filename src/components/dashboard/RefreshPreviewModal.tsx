import React, { useEffect, useRef, useState } from "react";
import DOMPurify from "dompurify";
import { searchConsoleInsightsService, type ArticleRefreshDetail } from "../../services/api";
import { MarkdownView } from "../article-generate/MarkdownView";
import { NewLinksList } from "./SeoAuditView";
import { t, formatNumber } from "../../i18n";

/** متن بخش: Markdown برای مقاله‌ی یوتیکس، HTML پاک‌سازی‌شده برای پست قدیمی وردپرس */
const SectionBody: React.FC<{ text: string; format: ArticleRefreshDetail["format"] }> = ({ text, format }) =>
  format === "html" ? (
    <div
      className="[&_a]:text-accent [&_a]:underline [&_h2]:mb-2 [&_h2]:text-sm [&_h2]:font-semibold [&_h3]:mb-1 [&_h3]:mt-3 [&_h3]:font-medium [&_img]:my-2 [&_img]:max-h-40 [&_img]:rounded-lg [&_li]:mr-4 [&_ol]:list-decimal [&_p]:mb-2 [&_table]:text-sm [&_ul]:list-disc"
      dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(text, { FORBID_TAGS: ["style", "form", "iframe"] }) }}
    />
  ) : (
    <MarkdownView text={text} />
  );

interface RefreshPreviewModalProps {
  siteId: string;
  refreshId: string;
  onClose: () => void;
  /** بعد از انتشار/کنار گذاشتن، فهرست بیرون دوباره بارگذاری شود */
  onChanged: () => void;
}

const fa = (n: number) => formatNumber(n);

/** پیش‌نمایش «قبل/بعد» یک به‌روزرسانی؛ تا کاربر تأیید نکند چیزی روی سایت عوض نمی‌شود. */
const RefreshPreviewModal: React.FC<RefreshPreviewModalProps> = ({ siteId, refreshId, onClose, onChanged }) => {
  const [detail, setDetail] = useState<ArticleRefreshDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"apply" | "discard" | null>(null);
  // اغلب عنوان و توضیح گوگل فعلی بهتر است؛ کاربر می‌تواند فقط همین دو را دست‌نخورده نگه دارد
  const [keepMeta, setKeepMeta] = useState(false);
  const [openSection, setOpenSection] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let alive = true;
    searchConsoleInsightsService.getRefresh(siteId, refreshId).then((res) => {
      if (!alive) return;
      if (res.success && res.data?.data) {
        setDetail(res.data.data);
        setOpenSection(res.data.data.sections[0]?.id ?? null);
      } else {
        setError(res.message || t("growth.preview.loadFailed"));
      }
    });
    return () => {
      alive = false;
    };
  }, [siteId, refreshId]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !busy && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, busy]);

  const act = async (action: "apply" | "discard") => {
    setBusy(action);
    setError(null);
    const res =
      action === "apply"
        ? await searchConsoleInsightsService.applyRefresh(siteId, refreshId, keepMeta)
        : await searchConsoleInsightsService.discardRefresh(siteId, refreshId);
    setBusy(null);
    if (!res.success) {
      setError(res.message || t("growth.gsc.actionFailed"));
      return;
    }
    onChanged();
    onClose();
  };

  const googleMetaProposed = !!(detail?.meta.after.meta_title || detail?.meta.after.meta_description);

  const metaRows = detail
    ? (["title", "meta_title", "meta_description"] as const)
        .filter((key) => detail.meta.after[key])
        .map((key) => ({
          key,
          label: key === "title" ? t("growth.preview.articleTitle") : key === "meta_title" ? t("growth.preview.googleTitle") : t("growth.preview.googleDescription"),
          before: detail.meta.before[key] || "—",
          after: detail.meta.after[key] as string,
        }))
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/40 p-0 sm:p-4" onClick={() => !busy && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="refresh-preview-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl bg-surface shadow-float"
      >
        <header className="flex items-start justify-between gap-3 border-b border-line p-4 sm:p-5">
          <div className="min-w-0">
            <h2 id="refresh-preview-title" className="text-sm sm:text-base font-semibold text-ink">
              {t("growth.preview.title")}
            </h2>
            <p className="mt-1 truncate text-sm text-muted">{detail?.article_title ?? "…"}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            disabled={!!busy}
            aria-label={t("growth.preview.close")}
            className="shrink-0 rounded-lg p-1.5 text-muted hover:bg-sunken disabled:opacity-50"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {!detail && !error && (
            <div className="space-y-2" aria-busy="true">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-16 animate-pulse rounded-xl bg-sunken motion-reduce:animate-none" />
              ))}
            </div>
          )}

          {error && (
            <div role="alert" className="rounded-xl border border-brick-200 bg-brick-50 p-3 text-sm text-brick-600">
              {error}
            </div>
          )}

          {detail && (
            <>
              {detail.summary && (
                <div className="rounded-xl border border-line/70 bg-sunken/70 p-3 text-sm leading-6 text-ink-soft ">
                  {detail.summary}
                </div>
              )}

              {detail.queries.length > 0 && (
                <div>
                  <h3 className="mb-2 text-sm font-medium text-ink">{t("growth.preview.queries")}</h3>
                  <ul className="flex flex-wrap gap-1.5">
                    {detail.queries.slice(0, 10).map((q) => (
                      <li key={q.query} className="rounded-full bg-accent-soft px-2.5 py-1 text-xs text-accent-hover">
                        {q.query}
                        <span className="ms-1 text-muted">
                          ({t("growth.gsc.impressionsCount", { count: q.impressions })}{q.position ? `, ${t("growth.gsc.position", { position: fa(Math.round(q.position)) })}` : ""})
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <NewLinksList links={detail.links ?? []} />

              {metaRows.map((row) => (
                <div key={row.key} className="rounded-xl border border-line p-3">
                  <h3 className="mb-2 text-sm font-medium text-ink">{row.label}</h3>
                  <p className="text-sm leading-6 text-muted line-through decoration-brick-200">{row.before}</p>
                  <p className="mt-1 text-sm font-medium leading-6 text-accent-hover ">{row.after}</p>
                </div>
              ))}

              {detail.sections.map((s) => {
                const open = openSection === s.id;
                return (
                  <div key={s.id} className="overflow-hidden rounded-xl border border-line">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenSection(open ? null : s.id)}
                      className="flex w-full items-center justify-between gap-2 p-3 text-start hover:bg-sunken/50"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium text-ink sm:text-sm">{s.heading}</span>
                        {s.instruction && <span className="mt-0.5 block text-xs leading-5 text-muted">{s.instruction}</span>}
                      </span>
                      <svg className={`h-4 w-4 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {open && (
                      <div className="grid gap-3 border-t border-line p-3 lg:grid-cols-2">
                        <div className="min-w-0 rounded-lg bg-sunken/50 p-3">
                          <p className="mb-2 text-sm font-medium text-muted">{t("growth.preview.current")}</p>
                          <div className="text-sm leading-7 text-muted">
                            <SectionBody text={s.before} format={detail.format} />
                          </div>
                        </div>
                        <div className="min-w-0 rounded-lg border border-accent/20 bg-accent-soft/30 p-3">
                          <p className="mb-2 text-sm font-medium text-accent">{t("growth.preview.new")}</p>
                          <div className="text-sm leading-7 text-ink">
                            <SectionBody text={s.after} format={detail.format} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </div>

        {detail && (
          <footer className="flex flex-col-reverse gap-2 border-t border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="space-y-1.5">
              <p className="text-sm text-muted">
                {t("growth.preview.cost", { credits: fa(detail.credit_used) })}
              </p>
              {detail.status === "ready" && googleMetaProposed && (
                <label className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                  <input
                    type="checkbox"
                    checked={keepMeta}
                    onChange={(e) => setKeepMeta(e.target.checked)}
                    disabled={!!busy}
                    className="h-3.5 w-3.5 accent-signal"
                  />
                  {t("growth.preview.keepMeta")}
                </label>
              )}
            </div>
            {detail.status === "ready" && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => act("discard")}
                  disabled={!!busy}
                  className="flex-1 rounded-xl border border-line px-4 py-2 text-sm font-medium text-ink-soft hover:bg-sunken disabled:opacity-50 sm:flex-none"
                >
                  {busy === "discard" ? "…" : t("growth.preview.discard")}
                </button>
                <button
                  type="button"
                  onClick={() => act("apply")}
                  disabled={!!busy}
                  className="flex-1 rounded-xl bg-action px-4 py-2 text-sm font-semibold text-on-action shadow-sm hover:bg-action-hover disabled:opacity-60 sm:flex-none"
                >
                  {busy === "apply" ? t("growth.preview.sending") : t("growth.preview.publish")}
                </button>
              </div>
            )}
          </footer>
        )}
      </div>
    </div>
  );
};

export default RefreshPreviewModal;
