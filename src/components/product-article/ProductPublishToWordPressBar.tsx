import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import type { ProductArticle } from "../../services/api";
import { Spinner, CheckIcon, PublishTargetIcon } from "../article-generate/UiBits";
import {
  getRemoteInfo,
  providerCopy,
  usePublishTarget,
  type PublishProvider,
} from "../article-generate/publishTarget";
import { PlanStatusBadge } from "../Layout";
import { t } from "../../i18n";

export type ProductWpBusyAction = "publish" | "update" | "delete" | null;

export interface ProductPublishToWordPressBarProps {
  siteId: number | string;
  article: ProductArticle;
  busy: ProductWpBusyAction;
  error: string | null;
  justSucceeded: boolean;
  onPublish: () => void;
  onUpdate: () => void;
  onDelete: () => void;
  onDismissError: () => void;
  /** مقصد انتشار سایت. اگر داده نشود، از روی بک‌اند (و در نبودش از روی مقاله) تشخیص داده می‌شود. */
  provider?: PublishProvider;
  /** وقتی مقدار داشته باشد بج پلن وسط نوار (فقط دسکتاپ) نمایش داده می‌شود. */
  isFreePlan?: boolean;
  /** نوار بخشی از header واحد سشن است. فقط دسکتاپ (lg+) رندر می‌شود. */
  embedded?: boolean;
}

const TrashIcon = () => (
  <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M8 2a1 1 0 00-1 1v1H4a1 1 0 000 2h12a1 1 0 100-2h-3V3a1 1 0 00-1-1H8zM5 7a1 1 0 011 1v8a2 2 0 002 2h4a2 2 0 002-2V8a1 1 0 112 0v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8a1 1 0 011-1z"
      clipRule="evenodd"
    />
  </svg>
);

/* ───────────────────────── نوار دسکتاپ ───────────────────────── */

export const ProductPublishToWordPressBar: React.FC<ProductPublishToWordPressBarProps> = ({
  siteId,
  article,
  busy,
  error,
  justSucceeded,
  onPublish,
  onUpdate,
  onDelete,
  onDismissError,
  provider: providerProp,
  isFreePlan,
  embedded = false,
}) => {
  const navigate = useNavigate();
  const { provider, connected } = usePublishTarget(siteId, article, providerProp);
  const copy = providerCopy(provider);
  const { alreadySynced, isDraft, remoteUrl } = getRemoteInfo(article, provider);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isBusy = busy !== null;
  const canPublish = article.status === "completed" && !isBusy && connected === true;
  const checkingConnection = connected === null;

  const handleDeleteClick = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setConfirmDelete(false);
    onDelete();
  };

  const goConnect = () => navigate(`/sites/${siteId}/dashboard`);

  const headerClassName = embedded
    ? "hidden lg:block fixed inset-x-0 top-0 z-40 border-b border-[#E4E5F0] bg-[#FAFAFE]/95 px-4 py-2.5 shadow-sm backdrop-blur lg:start-[var(--layout-content-right)] sm:px-6"
    : "hidden lg:block sticky top-0 z-20 mb-4 border-b border-slate-200 bg-white/85 px-4 py-3 backdrop-blur sm:px-6";

  return (
    <div className={headerClassName}>
      <div className="relative mx-auto flex max-w-4xl items-center justify-between gap-2 sm:gap-3">
        <div className="relative z-10 flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {alreadySynced && (
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isDraft ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {isDraft ? copy.draft : t("dashboard.publishStatus.published")}
                </span>
              )}
            </div>

            {!checkingConnection && connected === false && !alreadySynced && (
              <div className="text-[11px] font-bold text-amber-600">{copy.notConnected}</div>
            )}

            {connected !== false && !canPublish && !alreadySynced && !isBusy && !checkingConnection && (
              <div className="text-[11px] text-slate-400">
                {article.status === "failed"
                  ? t("article.publish.finishFirst")
                  : t("article.publish.whenReady")}
              </div>
            )}

            {alreadySynced && remoteUrl && (
              <a
                href={remoteUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-bold text-slate-500 underline decoration-slate-200 underline-offset-2 hover:text-emerald-600"
              >
                {copy.view}
              </a>
            )}
          </div>
        </div>

        {isFreePlan !== undefined && (
          <div className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center lg:flex">
            <div className="pointer-events-auto">
              <PlanStatusBadge isFreePlan={isFreePlan} onUpgrade={() => navigate("/subscription")} size="lg" />
            </div>
          </div>
        )}

        <div className="relative z-10 flex shrink-0 items-center gap-2">
          {checkingConnection ? (
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-400"
            >
              <Spinner className="h-3.5 w-3.5" />
              {t("article.publish.checking")}
            </button>
          ) : !connected ? (
            <button
              type="button"
              onClick={goConnect}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-700"
            >
              <PublishTargetIcon provider={provider} />
              {copy.connect}
            </button>
          ) : !alreadySynced ? (
            <button
              type="button"
              onClick={onPublish}
              disabled={!canPublish}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy === "publish" ? <Spinner className="h-3.5 w-3.5 text-white" /> : <PublishTargetIcon provider={provider} />}
              {busy === "publish" ? t("article.publish.publishing") : copy.publish}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onUpdate}
                disabled={isBusy}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  justSucceeded && !isBusy ? "bg-emerald-500 hover:bg-emerald-600" : "bg-slate-900 hover:bg-slate-700"
                }`}
              >
                {busy === "update" ? (
                  <Spinner className="h-3.5 w-3.5 text-white" />
                ) : justSucceeded ? (
                  <CheckIcon />
                ) : (
                  <PublishTargetIcon provider={provider} />
                )}
                {busy === "update" ? t("article.publish.updating") : justSucceeded ? t("article.publish.updated") : copy.update}
              </button>

              <button
                type="button"
                onClick={handleDeleteClick}
                onBlur={() => setConfirmDelete(false)}
                disabled={isBusy}
                className={`inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  confirmDelete ? "bg-rose-600 text-white hover:bg-rose-700" : "bg-rose-50 text-rose-600 hover:bg-rose-100"
                }`}
              >
                {busy === "delete" ? <Spinner className="h-3.5 w-3.5" /> : <TrashIcon />}
                {busy === "delete" ? t("article.publish.deleting") : confirmDelete ? t("article.publish.confirmDelete") : copy.remove}
              </button>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="mx-auto mt-2 flex max-w-4xl items-center justify-between gap-3 rounded-xl bg-rose-50 px-3 py-2">
          <p className="text-[11px] font-bold text-rose-600">{error}</p>
          <button onClick={onDismissError} className="shrink-0 text-[11px] text-rose-400">
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

/* ───────────────────────── دکمه‌ی موبایل ─────────────────────────
   floating=true: دکمه‌ی شناور پایین صفحه (مستقل از هدر Layout) و منوی آن
   با portal در document.body رندر می‌شود تا هیچ والدِ دارای
   transform/backdrop-filter جای آن را خراب نکند. */

export const ProductWordPressHeaderControl: React.FC<
  Omit<ProductPublishToWordPressBarProps, "isFreePlan" | "embedded"> & { floating?: boolean }
> = ({
  siteId,
  article,
  busy,
  error,
  justSucceeded,
  onPublish,
  onUpdate,
  onDelete,
  onDismissError,
  provider: providerProp,
  floating = false,
}) => {
  const navigate = useNavigate();
  const { provider, connected } = usePublishTarget(siteId, article, providerProp);
  const copy = providerCopy(provider);
  const { alreadySynced, isDraft, remoteUrl } = getRemoteInfo(article, provider);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      // منو داخل portal است، پس باید جداگانه چک شود وگرنه کلیک روی منو «بیرون» حساب می‌شود.
      if (containerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setMenuOpen(false);
      setConfirmDelete(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [menuOpen]);

  const isBusy = busy !== null;
  const canPublish = article.status === "completed" && !isBusy && connected === true;
  const checkingConnection = connected === null;

  const goConnect = () => {
    setMenuOpen(false);
    navigate(`/sites/${siteId}/dashboard`);
  };

  const handleDeleteClick = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setConfirmDelete(false);
    setMenuOpen(false);
    onDelete();
  };

  let label: string = copy.name;
  if (checkingConnection) {
    label = t("layout.nav.checking");
  } else if (!connected) {
    label = copy.publish;
  } else if (!alreadySynced) {
    label = busy === "publish" ? t("article.publish.publishing") : t("article.publish.publish");
  } else {
    label = busy === "update" ? t("article.publish.updating") : justSucceeded ? t("article.publish.updated") : t("article.publish.update");
  }

  const menu = menuOpen
    ? createPortal(
        <div
          ref={menuRef}
          className={`fixed end-4 start-4 z-[55] mx-auto max-w-xs rounded-xl border border-[#E4E5F0] bg-[#FAFAFE] p-2 shadow-lg ${
            floating ? "bottom-[calc(5rem+env(safe-area-inset-bottom))]" : "top-16"
          }`}
        >
          {checkingConnection && (
            <div className="flex items-center gap-2 px-2 py-2 text-xs font-bold text-slate-400">
              <Spinner className="h-3.5 w-3.5" />
              {t("article.publish.checking")}
            </div>
          )}

          {!checkingConnection && !connected && (
            <button
              type="button"
              onClick={goConnect}
              className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <PublishTargetIcon provider={provider} />
              {copy.connect}
            </button>
          )}

          {!checkingConnection && connected && !alreadySynced && (
            <button
              type="button"
              onClick={() => {
                onPublish();
                setMenuOpen(false);
              }}
              disabled={!canPublish}
              className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy === "publish" ? <Spinner className="h-3.5 w-3.5" /> : <PublishTargetIcon provider={provider} />}
              {busy === "publish" ? t("article.publish.publishing") : copy.publish}
            </button>
          )}

          {!checkingConnection && connected && !alreadySynced && !canPublish && !isBusy && (
            <p className="px-2 pb-1 text-[11px] text-slate-400">
              {article.status === "failed"
                ? t("article.publish.finishFirst")
                : t("article.publish.whenReady")}
            </p>
          )}

          {!checkingConnection && connected && alreadySynced && (
            <>
              <button
                type="button"
                onClick={() => {
                  onUpdate();
                  setMenuOpen(false);
                }}
                disabled={isBusy}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {busy === "update" ? (
                  <Spinner className="h-3.5 w-3.5" />
                ) : justSucceeded ? (
                  <CheckIcon />
                ) : (
                  <PublishTargetIcon provider={provider} />
                )}
                {busy === "update" ? t("article.publish.updating") : justSucceeded ? t("article.publish.updated") : copy.update}
              </button>

              <button
                type="button"
                onClick={handleDeleteClick}
                disabled={isBusy}
                className={`mt-1 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-40 ${
                  confirmDelete ? "bg-rose-600 text-white" : "text-rose-600 hover:bg-rose-50"
                }`}
              >
                {busy === "delete" ? <Spinner className="h-3.5 w-3.5" /> : <TrashIcon />}
                {busy === "delete" ? t("article.publish.deleting") : confirmDelete ? t("article.publish.confirmDelete") : copy.remove}
              </button>

              {remoteUrl && (
                <a
                  href={remoteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 flex items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold text-slate-500 hover:bg-slate-100"
                >
                  {copy.view}
                </a>
              )}
            </>
          )}

          {error && (
            <div className="mt-1 flex items-center justify-between gap-2 rounded-lg bg-rose-50 px-2 py-1.5">
              <p className="text-[10px] font-bold text-rose-600">{error}</p>
              <button onClick={onDismissError} className="shrink-0 text-[10px] text-rose-400">
                ✕
              </button>
            </div>
          )}
        </div>,
        document.body,
      )
    : null;

  return (
    <div ref={containerRef} className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        className={`relative inline-flex items-center gap-2 rounded-full bg-slate-900 font-black text-white transition-colors hover:bg-slate-700 active:bg-slate-800 ${
          floating ? "px-5 py-3 text-xs shadow-lg shadow-slate-900/30" : "px-2.5 py-1 text-[11px] shadow-sm"
        }`}
      >
        {floating && (busy !== null ? <Spinner className="h-3.5 w-3.5 text-white" /> : <PublishTargetIcon provider={provider} />)}
        <span className="whitespace-nowrap">{label}</span>
        {alreadySynced && (
          <span
            className={`absolute -end-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-white ${
              isDraft ? "bg-amber-400" : "bg-emerald-400"
            }`}
          />
        )}
      </button>
      {menu}
    </div>
  );
};