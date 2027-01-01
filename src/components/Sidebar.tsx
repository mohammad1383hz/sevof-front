// src/components/Sidebar.tsx
import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { LogOut, UserRound } from "lucide-react";
import { tokenStorage } from "../services/api";
import type { User } from "../types";
import { formatNumber, t, tMaybe } from "../i18n";

export type SidebarView = "info" | "articles" | "plans" | "support" | "product-seo" | "page-product-seo" | "category-seo" | "past-articles" | "seo-audit" | "account";

/** وضعیت تشخیص فروشگاهی بودن سایت: در حال بررسی / فروشگاهی / غیرفروشگاهی */
export type ShopStatus = "checking" | "shop" | "not_shop";

export interface SidebarArticleItem {
  id: number | string;
  title: string;
  status?: string;
}

export interface SidebarConversationItem {
  id: number | string;
  kind: "analysis" | "chat" | "product";
  title: string;
  last_message_at?: string | null;
}

/** آیتم یک دامنه در سوییچرِ سایدبار */
export interface SidebarSiteItem {
  id: number | string;
  domain: string;
  status?: string;
}

interface SidebarProps {
  siteDomain?: string | null;
  activeView: SidebarView;
  /** @deprecated دیگر استفاده نمی‌شود — برای سازگاری با صفحاتی که هنوز پاس می‌دهند اختیاری نگه داشته شده. */
  onSelectInfo?: () => void;
  /** کلیک روی «سئوی محتوایی» → برگشت به چت/داشبورد پیش‌فرض (مقالات عادی).
   *  برای همه‌ی سایت‌ها (به‌همراه «سئوی محصولات») نشان داده می‌شود. */
  onSelectContentSeo?: () => void;
  /** کلیک روی «اتصال به وردپرس» → صفحه‌ی داشبورد مقالات */
  onConnectWordpress: () => void;
  /** کلیک روی «پلن‌ها» → ناوبری به صفحه‌ی پلن‌ها / اشتراک */
  onSelectPlans: () => void;
  onSelectSupport: () => void;
  /** کلیک روی «سئوی محصولات» → صفحه‌ی ایده‌های سئوی محصولات و گفتگوهای مربوط به آن */
  onSelectProductSeo?: () => void;
  /** کلیک روی «سئوی صفحه محصول» (اختیاری). اگر پاس داده نشود، Sidebar خودش به
   *  /sites/:siteId/page-product-seo می‌رود. رفتارش مثل «سئوی محصولات» به shopStatus وابسته است. */
  onSelectPageProductSeo?: () => void;
  /** وضعیت تشخیص فروشگاهی بودن سایت: در حال بررسی / فروشگاهی / غیرفروشگاهی */
  shopStatus?: ShopStatus;
  /** سایت وردپرسی است؟ فقط برای سایت‌های وردپرسی «سئوی صفحه محصول» نمایش داده می‌شود.
   *  برای سایت غیر وردپرسی فقط «سئوی محصولات» دیده می‌شود. */
  isWordpress?: boolean;
  articles: SidebarArticleItem[];
  articlesLoading?: boolean;
  onSelectArticle?: (article: SidebarArticleItem) => void;

  // ── مقالات محصول (فقط سایت‌های ووکامرسی) ──
  isWoocommerce?: boolean;
  productArticles?: SidebarArticleItem[];
  productArticlesLoading?: boolean;
  onSelectProductArticle?: (article: SidebarArticleItem) => void;

  conversations?: SidebarConversationItem[];
  conversationsLoading?: boolean;
  activeConversationId?: string | number;
  onSelectConversation?: (conversation: SidebarConversationItem) => void;
  onNewConversation?: () => void;
  /** شناسه‌ی مقاله‌ای که هم‌اکنون در حال نمایش است (برای هایلایت آیتم فعال) */
  activeArticleId?: string | number;
  /** پنل گفتگوی AI مقاله (اختیاری) — فقط در دسکتاپ نمایش داده می‌شود. */
  chatPanel?: React.ReactNode;
  chatOpen?: boolean;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  desktopOpen?: boolean;
  onDesktopClose?: () => void;

  // ── سوییچر دامنه ──
  sites?: SidebarSiteItem[];
  sitesLoading?: boolean;
  activeSiteId?: number | string;
  onSelectSite?: (site: SidebarSiteItem) => void;
  onDeleteSite?: (site: SidebarSiteItem) => Promise<void> | void;
  /** Asks for confirmation first, then signs out. */
  onLogout?: () => void;
}

const STATUS_STYLES: Record<string, string> = {
  published: "bg-moss-50 text-moss-700",
  draft: "bg-sunken text-ink-soft",
  pending: "bg-line text-muted",
};

function StatusDot({ status }: { status?: string }) {
  const cls = STATUS_STYLES[status ?? ""] ?? "bg-line text-muted";
  return <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${cls.split(" ")[0]}`} />;
}

// ── استایل مشترک دکمه‌های منو ───────────────────────────────────────────────

const navBtnBase =
  "w-full flex h-9 items-center gap-2.5 text-start rounded-lg px-2.5 text-sm transition-colors duration-150";
// The open page lifts off the frame and its icon takes the signal colour.
const navBtnActive = "bg-surface font-medium text-ink shadow-card [&>svg]:text-signal-text";
const navBtnIdle = "text-ink-soft hover:bg-ink/5 hover:text-ink";
// Space between groups, so the list reads as tasks rather than one long run.
const navGroup = "space-y-0.5";
const groupLabel = "px-2.5 pb-1.5 text-xs font-medium text-muted";

// ── دکمه‌ی منوی وابسته به فروشگاهی بودن سایت ─────────────────────────────────
// سه حالت: در حال بررسی (غیرفعال + لودینگ) / فروشگاهی (فعال) / غیرفروشگاهی (غیرفعال).

/** Quiet "New" label for recently added features. */
const NewBadge: React.FC = () => (
  <span className="shrink-0 text-xs font-medium text-signal-text">{t("layout.nav.newBadge")}</span>
);

const ShopGatedNavButton: React.FC<{
  label: string;
  iconPath: string;
  active: boolean;
  shopStatus: ShopStatus;
  onClick: () => void;
  isNew?: boolean;
}> = ({ label, iconPath, active, shopStatus, onClick, isNew }) => (
  <button
    type="button"
    disabled={shopStatus !== "shop"}
    aria-busy={shopStatus === "checking"}
    onClick={shopStatus === "shop" ? onClick : undefined}
    aria-current={active ? "page" : undefined}
    className={`${navBtnBase} ${
      shopStatus !== "shop"
        ? "cursor-not-allowed text-muted"
        : active
          ? navBtnActive
          : navBtnIdle
    }`}
  >
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={iconPath} />
    </svg>
    <span className="flex-1 min-w-0 truncate">{label}</span>

    {/* در حال بررسی: لودینگ */}
    {shopStatus === "checking" && (
      <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-accent" />
        {t("layout.nav.checking")}
      </span>
    )}

    {isNew && shopStatus === "shop" && <NewBadge />}
  </button>
);

const PRODUCT_SEO_ICON =
  "M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z";

const PAGE_PRODUCT_SEO_ICON =
  "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z";

// آیکون «سئوی دسته‌بندی‌ها» (پوشه‌ی دسته‌بندی، heroicons outline)
const CATEGORY_SEO_ICON =
  "M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z";

// ── سوییچر دامنه ──────────────────────────────────────────────────────────

const SITE_STATUS_DOT: Record<string, string> = {
  pending: "bg-line",
  crawling: "bg-signal",
  analyzing: "bg-signal",
  completed: "bg-signal",
  failed: "bg-brick-600",
};

const SiteSwitcher: React.FC<{
  currentDomain?: string | null;
  sites: SidebarSiteItem[];
  sitesLoading?: boolean;
  activeSiteId?: number | string;
  onSelectSite?: (site: SidebarSiteItem) => void;
  onDeleteSite?: (site: SidebarSiteItem) => Promise<void> | void;
}> = ({ currentDomain, sites, sitesLoading, activeSiteId, onSelectSite, onDeleteSite }) => {
  const [open, setOpen] = useState(false);
  const [deleteCandidate, setDeleteCandidate] = useState<SidebarSiteItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | number | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div ref={boxRef} className="relative flex-1 min-w-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-2.5 min-w-0 text-start"
      >
        <div className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
          <img src="/logo.svg" alt="Sevof" className="h-full w-full object-contain" />
        </div>
        {currentDomain ? (
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-5 text-muted">{t("layout.sites.active")}</p>
            <p dir="ltr" className="truncate text-start text-sm font-medium leading-5 text-ink rtl:text-end">{currentDomain}</p>
          </div>
        ) : (
          <p className="text-sm font-medium text-muted flex-1">{t("layout.sites.none")}</p>
        )}
        <svg aria-hidden="true"
          className={`w-3.5 h-3.5 shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {open && (
        <div className="absolute start-0 top-full mt-2 w-72 rounded-xl border border-line bg-surface shadow-float z-50 overflow-hidden">
          <div className="max-h-64 overflow-y-auto py-1.5">
            {sitesLoading && (
              <div className="flex items-center gap-2 px-3 py-2.5">
                <div className="h-3 w-3 border-2 border-line border-t-accent rounded-full animate-spin" />
                <p className="text-sm text-muted">{t("common.status.loading")}</p>
              </div>
            )}
            {!sitesLoading && sites.length === 0 && (
              <p className="text-sm text-muted px-3 py-2.5">{t("layout.sites.empty")}</p>
            )}
            {!sitesLoading && sites.map((s) => {
              const isActive = activeSiteId !== undefined && String(s.id) === String(activeSiteId);
              return (
                <div
                  key={s.id}
                  className={`w-full flex items-center gap-2 text-start px-3 py-2.5 text-sm transition-colors duration-150 ${
 isActive ? "bg-accent-soft text-accent font-medium" : "text-ink-soft hover:bg-canvas"
 }`}
                >
                  <button
                    type="button"
                    onClick={() => { onSelectSite?.(s); setOpen(false); }}
                    className="flex min-w-0 flex-1 items-center gap-2 text-start"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${SITE_STATUS_DOT[s.status ?? ""] ?? "bg-line"}`} />
                    <span dir="ltr" className="truncate flex-1">{s.domain}</span>
                  </button>
                  {s.status && (
                    <span className="text-xs text-muted shrink-0">
                      {tMaybe(`layout.siteStatus.${s.status}`, s.status)}
                    </span>
                  )}
                  {onDeleteSite && (
                    <button
                      type="button"
                      aria-label={t("layout.sites.removeAria", { domain: s.domain })}
                      title={t("layout.sites.remove")}
                      disabled={deletingId !== null}
                      onClick={(event) => {
                        event.stopPropagation();
                        setDeleteError(null);
                        setDeleteCandidate(s);
                      }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-brick-50 hover:text-brick-600 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M6 7.5h12m-9 0V5.25A1.25 1.25 0 0110.25 4h3.5A1.25 1.25 0 0115 5.25V7.5m-7.5 0v11.25A1.25 1.25 0 008.75 20h6.5A1.25 1.25 0 0016.5 18.75V7.5m-6 3v6m3-6v6"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {deleteCandidate && onDeleteSite && (
            <div
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4"
              onClick={() => deletingId === null && setDeleteCandidate(null)}
            >
              <div
                className="w-full max-w-xs rounded-2xl bg-surface p-5 text-center shadow-float"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-brick-50 text-brick-600">
                  <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M6 7.5h12m-9 0V5.25A2.25 2.25 0 0111.25 3h1.5A2.25 2.25 0 0115 5.25V7.5m-7.5 0v11.25A2.25 2.25 0 009.75 21h4.5a2.25 2.25 0 002.25-2.25V7.5m-6 3v6m3-6v6"
                    />
                  </svg>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-ink">{t("layout.sites.removeTitle")}</h3>
                <p className="mt-1 text-sm font-medium text-muted">{t("layout.sites.removeConfirm")}</p>
                <p dir="ltr" className="mt-2 truncate text-sm font-semibold text-brick-600">{deleteCandidate.domain}</p>
                {deleteError && <p className="mt-2 text-sm font-medium text-brick-600">{deleteError}</p>}
                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={() => setDeleteCandidate(null)} disabled={deletingId !== null} className="h-9 flex-1 rounded-xl bg-sunken text-sm font-semibold text-ink-soft transition-colors hover:bg-line disabled:opacity-50">{t("common.actions.cancel")}</button>
                  <button
                    type="button"
                    disabled={deletingId !== null}
                    onClick={async () => {
                      setDeletingId(deleteCandidate.id);
                      try {
                        await onDeleteSite(deleteCandidate);
                        setDeleteCandidate(null);
                      } catch (error) {
                        setDeleteError(error instanceof Error ? error.message : t("layout.sites.deleteFailed"));
                      } finally {
                        setDeletingId(null);
                      }
                    }}
                    className="flex h-9 flex-1 items-center justify-center gap-1 rounded-xl bg-brick-600 text-sm font-semibold text-white transition-colors hover:bg-brick-600 disabled:opacity-60"
                  >
                    {deletingId !== null && <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />}
                    {t("layout.sites.removeConfirmButton")}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="border-t border-line p-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate("/dashboard?new=1", { replace: true });
              }}
              className="group flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-start transition-colors duration-150 hover:bg-sunken"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line text-ink">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-ink">{t("layout.sites.add")}</span>
                <span className="block truncate text-xs font-medium text-muted">{t("layout.sites.addHint")}</span>
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Sidebar اصلی ─────────────────────────────────────────────────────────

const Sidebar: React.FC<SidebarProps> = ({
  siteDomain,
  activeView,
  onSelectContentSeo,
  onConnectWordpress,
  onSelectPlans,
  onSelectSupport,
  onSelectProductSeo,
  onSelectPageProductSeo,
  shopStatus = "shop",
  isWordpress = false,
  articles,
  articlesLoading,
  onSelectArticle,
  isWoocommerce = false,
  productArticles = [],
  productArticlesLoading = false,
  onSelectProductArticle,
  conversations = [],
  conversationsLoading = false,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  activeArticleId,
  chatPanel,
  chatOpen = true,
  mobileOpen = false,
  onMobileClose,
  desktopOpen = true,
  onDesktopClose,
  sites = [],
  sitesLoading = false,
  activeSiteId,
  onSelectSite,
  onDeleteSite,
  onLogout,
}) => {
  const user = tokenStorage.getUser<User>();
  const accountName = user?.name || user?.email;
  const [conversationsOpen, setConversationsOpen] = useState(true);
  const [articlesModalOpen, setArticlesModalOpen] = useState(false);

  const navigate = useNavigate();
  const { siteId: routeSiteId } = useParams();
  const { pathname } = useLocation();

  const withMobileClose = (fn: () => void) => () => {
    fn();
    onMobileClose?.();
  };

  const totalArticlesCount = articles.length + (isWoocommerce ? productArticles.length : 0);

  // دو حالت «سئوی محتوایی» / «سئوی محصولات» برای همه‌ی سایت‌ها نمایش داده می‌شود
  // (دیگر به ووکامرسی بودن وابسته نیست). فعال/غیرفعال بودنِ «سئوی محصولات» و
  // «سئوی صفحه محصول» با shopStatus کنترل می‌شود.
  const showSeoModes = !!onSelectContentSeo && !!onSelectProductSeo;

  // «سئوی صفحه محصول» به Layout وابسته نیست:
  //  - اگر onSelectPageProductSeo پاس داده نشود، خودِ Sidebar با شناسه‌ی سایت (پراپ یا آدرس) ناوبری می‌کند.
  //  - فعال بودن آیتم از روی آدرس هم تشخیص داده می‌شود، نه فقط activeView.
  const pageProductSeoSiteId = activeSiteId ?? routeSiteId;
  const goPageProductSeo =
    onSelectPageProductSeo ??
    (pageProductSeoSiteId !== undefined
      ? () => navigate(`/sites/${pageProductSeoSiteId}/page-product-seo`)
      : undefined);
  const onPageProductSeoRoute = pathname.endsWith("/page-product-seo");

  // «سئوی دسته‌بندی‌ها»: مثل «سئوی صفحه محصول»، صفحه‌ی مستقل هر سایت
  const goCategorySeo =
    pageProductSeoSiteId !== undefined
      ? () => navigate(`/sites/${pageProductSeoSiteId}/category-seo`)
      : undefined;
  const onCategorySeoRoute = pathname.endsWith("/category-seo");

  // «سئوی صفحه محصول» فقط برای سایت‌های وردپرسی نمایش داده می‌شود.
  // (سایت غیر وردپرسی → فقط «سئوی محصولات» دیده می‌شود.)
  const showPageProductSeo = isWordpress && !!goPageProductSeo;

  // «آپدیت مقاله‌های گذشته»: صفحه‌ی مستقل هر سایت؛ فعال بودنش از روی آدرس هم تشخیص داده می‌شود
  const onPastArticlesRoute = pathname.endsWith("/past-articles");
  const onSeoAuditRoute = pathname.endsWith("/seo-audit");

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 start-0 z-50 h-dvh w-72
          lg:static lg:z-auto lg:h-full
          ${desktopOpen ? "lg:w-[17rem]" : "lg:hidden"}
          shrink-0 flex flex-col bg-frame max-lg:border-e max-lg:border-line
          transform transition duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "max-lg:-translate-x-full max-lg:rtl:translate-x-full"}
        `}
      >
        {/* Brand / domain header */}
        <div className="shrink-0 h-16 ps-4 pe-2 flex items-center justify-between gap-1">
          <SiteSwitcher
            currentDomain={siteDomain}
            sites={sites}
            sitesLoading={sitesLoading}
            activeSiteId={activeSiteId}
            onSelectSite={onSelectSite}
            onDeleteSite={onDeleteSite}
          />

          <button
            type="button"
            onClick={() => {
              onMobileClose?.();
              onDesktopClose?.();
            }}
            className="shrink-0 h-9 w-9 rounded-lg flex items-center justify-center text-muted hover:bg-ink/5 hover:text-ink transition-colors lg:hidden"
            aria-label={t("layout.sidebar.closeMenu")}
          >
            <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* گفتگوی جدید */}
        {onNewConversation && (
          <div className="shrink-0 px-3 pt-1">
            <button
              type="button"
              onClick={withMobileClose(() => onNewConversation())}
              className="press flex w-full items-center justify-center h-10 gap-2 rounded-lg bg-action px-3 text-sm font-semibold text-on-action hover:bg-action-hover"
            >
              <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              <span>{t("layout.nav.newChat")}</span>
            </button>
          </div>
        )}

        {/* Nav */}
        <nav
          className={`px-3 py-5 space-y-6 flex-1 overflow-y-auto ${
            chatPanel && chatOpen ? "lg:flex-none lg:shrink-0 lg:max-h-[42vh]" : ""
          }`}
        >
          <div className={navGroup}>
          <p className={groupLabel}>{t("layout.nav.groupRun")}</p>
          {/* اتوماسیون / اتصال به وردپرس */}
          <button
            type="button"
            onClick={withMobileClose(onConnectWordpress)}
            className={`${navBtnBase} ${activeView === "articles" && !activeArticleId && !onPastArticlesRoute ? navBtnActive : navBtnIdle}`}
          >
            <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
              />
            </svg>
            <span>{t("layout.nav.automation")}</span>
          </button>

          {/* دکتر سئو — اسکن رایگان سایت و رفع ایرادها */}
          {pageProductSeoSiteId !== undefined && (
            <button
              type="button"
              onClick={withMobileClose(() => navigate(`/sites/${pageProductSeoSiteId}/seo-audit`))}
              aria-current={activeView === "seo-audit" || onSeoAuditRoute ? "page" : undefined}
              className={`${navBtnBase} ${activeView === "seo-audit" || onSeoAuditRoute ? navBtnActive : navBtnIdle}`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                />
              </svg>
              <span className="flex-1 min-w-0 truncate">{t("layout.nav.seoDoctor")}</span>
              <NewBadge />
            </button>
          )}

          {/* آپدیت مقاله‌های گذشته — مقاله‌هایی که قبلاً روی سایت بوده‌اند */}
          {pageProductSeoSiteId !== undefined && (
            <button
              type="button"
              onClick={withMobileClose(() => navigate(`/sites/${pageProductSeoSiteId}/past-articles`))}
              aria-current={activeView === "past-articles" || onPastArticlesRoute ? "page" : undefined}
              className={`${navBtnBase} ${activeView === "past-articles" || onPastArticlesRoute ? navBtnActive : navBtnIdle}`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                />
              </svg>
              <span className="flex-1 min-w-0 truncate">{t("growth.past.title")}</span>
              <NewBadge />
            </button>
          )}

          </div>

          <div className={navGroup}>
          <p className={groupLabel}>{t("layout.nav.groupWrite")}</p>
          {/* ── حالت‌های سئو ──
              «سئوی محتوایی» (پیش‌فرض) همیشه فعال است. «سئوی محصولات» برای همه‌ی
              سایت‌ها نمایش داده می‌شود و «سئوی صفحه محصول» فقط برای سایت‌های
              وردپرسی. هر دو با shopStatus کنترل می‌شوند: در حال بررسی
              (غیرفعال + لودینگ) / فروشگاهی (فعال) /
              غیرفروشگاهی (غیرفعال + یک متن توضیحی زیر دکمه‌ها). */}
          {showSeoModes && (
            <>
              {/* سئوی محتوایی — برگشت به چت پیش‌فرض (مقالات عادی) */}
              <button
                type="button"
                onClick={withMobileClose(onSelectContentSeo!)}
                aria-current={activeView === "info" && !onPageProductSeoRoute ? "page" : undefined}
                className={`${navBtnBase} ${activeView === "info" && !onPageProductSeoRoute ? navBtnActive : navBtnIdle}`}
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                  />
                </svg>
                <span className="flex-1 min-w-0 truncate">{t("layout.nav.contentSeo")}</span>
              </button>

              {/* سئوی محصولات — برای همه‌ی سایت‌ها */}
              <ShopGatedNavButton
                label={t("layout.nav.productSeo")}
                iconPath={PRODUCT_SEO_ICON}
                active={activeView === "product-seo"}
                shopStatus={shopStatus}
                onClick={withMobileClose(onSelectProductSeo!)}
              />

              {/* سئوی صفحه محصول — فقط برای سایت‌های وردپرسی. رفتارش دقیقاً مثل
                  «سئوی محصولات» است (به shopStatus وابسته است). */}
              {showPageProductSeo && (
                <ShopGatedNavButton
                  label={t("layout.nav.productPageSeo")}
                  iconPath={PAGE_PRODUCT_SEO_ICON}
                  active={activeView === "page-product-seo" || onPageProductSeoRoute}
                  shopStatus={shopStatus}
                  onClick={withMobileClose(goPageProductSeo!)}
                />
              )}

              {/* سئوی دسته‌بندی‌ها و برندها — مثل «سئوی صفحه محصول» فقط برای سایت‌های وردپرسی */}
              {isWordpress && goCategorySeo && (
                <ShopGatedNavButton
                  label={t("layout.nav.categorySeo")}
                  iconPath={CATEGORY_SEO_ICON}
                  active={activeView === "category-seo" || onCategorySeoRoute}
                  shopStatus={shopStatus}
                  onClick={withMobileClose(goCategorySeo)}
                  isNew
                />
              )}

              {/* غیرفروشگاهی: متن کوتاه زیر دکمه‌ها */}
              {shopStatus === "not_shop" && (
                <p className="mx-3 mb-1 text-sm font-medium leading-5 text-brick-600">
                  {t("layout.nav.notShop")}
                </p>
              )}
            </>
          )}

          {/* مقالات */}
          <button
            type="button"
            onClick={withMobileClose(() => setArticlesModalOpen(true))}
            className={`${navBtnBase} ${navBtnIdle}`}
            aria-haspopup="dialog"
            aria-expanded={articlesModalOpen}
          >
                          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m5.231 13.481L15 17.25m-1.519-2.121L12 17.25m-1.519-2.121L9 12.75m9.75-7.5v13.125c0 .621-.504 1.125-1.125 1.125H6.375A1.125 1.125 0 015.25 18.375V5.625c0-.621.504-1.125 1.125-1.125h6.61c.298 0 .584.119.795.33l4.115 4.115c.211.211.33.497.33.795z" />
              </svg>
            <span className="min-w-0 flex-1 truncate">{t("layout.nav.articles")}</span>
            {totalArticlesCount > 0 && <span className="shrink-0 text-xs text-muted">{formatNumber(totalArticlesCount)}</span>}
          </button>
          </div>

          {/* گفتگوها */}
          <div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setConversationsOpen((v) => !v)}
                className="flex h-8 min-w-0 flex-1 items-center justify-between rounded-lg px-2.5 text-start text-sm font-medium text-muted transition-colors duration-150 hover:bg-ink/5 hover:text-ink"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="truncate">{t("layout.nav.conversations")}</span>
                  {conversations.length > 0 && <span className="font-normal">{formatNumber(conversations.length)}</span>}
                </span>
                <svg className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 ${conversationsOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
            </div>

            {conversationsOpen && (
              <div className="space-y-0.5 pt-1">
                {conversationsLoading && (
                  <div className="flex items-center gap-2 px-2 py-2.5">
                    <div className="h-3 w-3 border-2 border-line border-t-accent rounded-full animate-spin" />
                    <p className="text-sm text-muted">{t("common.status.loading")}</p>
                  </div>
                )}
                {!conversationsLoading && conversations.length === 0 && (
                  <p className="text-sm text-muted px-2 py-2.5">{t("layout.nav.noConversations")}</p>
                )}
                {!conversationsLoading && conversations.map((conversation) => {
                  const isActive = activeConversationId !== undefined && String(conversation.id) === String(activeConversationId);
                  return (
                    <button
                      key={conversation.id}
                      type="button"
                      onClick={withMobileClose(() => onSelectConversation?.(conversation))}
                      title={conversation.title}
                      className={`block h-8 w-full truncate rounded-lg px-2.5 text-start text-sm transition-colors duration-150 ${isActive ? "bg-surface text-ink font-medium shadow-card" : "text-ink-soft hover:bg-ink/5 hover:text-ink"}`}
                    >
                      <span className="truncate">{conversation.title || t("layout.nav.untitledConversation")}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Account-level links stay put at the foot while the list above scrolls. */}
        <div className="order-last shrink-0 space-y-0.5 border-t border-line px-3 py-3">
          <button
            type="button"
            onClick={withMobileClose(onSelectPlans)}
            className={`${navBtnBase} ${activeView === "plans" ? navBtnActive : navBtnIdle}`}
          >
            <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0018.75 4.5H5.25A2.25 2.25 0 003 6.75v10.5A2.25 2.25 0 005.25 19.5z"
              />
            </svg>
            <span>{t("layout.nav.plans")}</span>
          </button>

          {/* پشتیبانی */}
          <button
            type="button"
            onClick={withMobileClose(onSelectSupport)}
            className={`${navBtnBase} ${activeView === "support" ? navBtnActive : navBtnIdle}`}
          >
            <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
              />
            </svg>
            <span>{t("layout.nav.support")}</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={withMobileClose(() => navigate("/profile"))}
              aria-current={activeView === "account" ? "page" : undefined}
              className={`${navBtnBase} min-w-0 ${activeView === "account" ? navBtnActive : navBtnIdle}`}
            >
              <UserRound className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span className="truncate">{accountName || t("layout.nav.account")}</span>
            </button>
            {onLogout && (
              <button
                type="button"
                onClick={withMobileClose(onLogout)}
                aria-label={t("layout.logout.action")}
                title={t("layout.logout.action")}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-brick-50 hover:text-brick-600"
              >
                <LogOut className="h-4 w-4 rtl:-scale-x-100" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* پنل چت — فقط دسکتاپ */}
        {chatPanel && (
          <div
            className={`hidden lg:flex lg:flex-col border-t border-line ${
              chatOpen ? "lg:min-h-0 lg:flex-1" : "lg:shrink-0"
            }`}
          >
            {chatPanel}
          </div>
        )}
      </aside>

      {articlesModalOpen && (
        <ArticlesModal
          articles={articles}
          articlesLoading={articlesLoading}
          productArticles={productArticles}
          productArticlesLoading={productArticlesLoading}
          showProductTab={isWoocommerce}
          activeView={activeView}
          activeArticleId={activeArticleId}
          onSelectArticle={(article) => {
            setArticlesModalOpen(false);
            onSelectArticle?.(article);
          }}
          onSelectProductArticle={(article) => {
            setArticlesModalOpen(false);
            onSelectProductArticle?.(article);
          }}
          onClose={() => setArticlesModalOpen(false)}
        />
      )}
    </>
  );
};

type ArticlesTab = "articles" | "products";

function ArticlesModal({
  articles,
  articlesLoading = false,
  productArticles = [],
  productArticlesLoading = false,
  showProductTab = false,
  activeView,
  activeArticleId,
  onSelectArticle,
  onSelectProductArticle,
  onClose,
}: {
  articles: SidebarArticleItem[];
  articlesLoading?: boolean;
  productArticles?: SidebarArticleItem[];
  productArticlesLoading?: boolean;
  showProductTab?: boolean;
  activeView: SidebarView;
  activeArticleId?: string | number;
  onSelectArticle: (article: SidebarArticleItem) => void;
  onSelectProductArticle: (article: SidebarArticleItem) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<ArticlesTab>(
    showProductTab && activeView === "product-seo" ? "products" : "articles"
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const isProductTab = showProductTab && tab === "products";
  const items = isProductTab ? productArticles : articles;
  const loading = isProductTab ? productArticlesLoading : articlesLoading;
  const handleSelect = isProductTab ? onSelectProductArticle : onSelectArticle;

  const isActiveItem = (id: string | number) => {
    if (activeArticleId === undefined) return false;
    const onProductPage = activeView === "product-seo";
    if (isProductTab !== onProductPage) return false;
    return String(id) === String(activeArticleId);
  };

  const tabs: { key: ArticlesTab; label: string; count: number }[] = [
    { key: "articles", label: t("layout.articles.standardTab"), count: articles.length },
    { key: "products", label: t("layout.articles.productTab"), count: productArticles.length },
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/45 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="articles-modal-title"
        className="flex max-h-[min(80vh,42rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-float"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 id="articles-modal-title" className="text-base font-semibold text-ink">{t("layout.articles.title")}</h2>
            <p className="mt-1 text-sm font-medium text-muted">{t("layout.articles.subtitle")}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-canvas hover:text-ink"
            aria-label={t("layout.articles.close")}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {showProductTab && (
          <div role="tablist" className="flex gap-1 border-b border-line px-4 pt-3 sm:px-5">
            {tabs.map((t) => {
              const selected = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTab(t.key)}
                  className={`-mb-px flex items-center gap-2 rounded-t-xl border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
 selected
 ? "border-signal text-accent"
 : "border-transparent text-muted hover:text-ink"
 }`}
                >
                  <span>{t.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-xs leading-none ${
                      selected ? "bg-accent-soft text-accent" : "bg-sunken text-muted"
                    }`}
                  >
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="min-h-0 overflow-y-auto p-4 sm:p-5">
          {loading && (
            <div className="flex items-center justify-center gap-3 py-12 text-sm font-medium text-muted">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-accent" />
              {t("layout.articles.loading")}
            </div>
          )}

          {!loading && items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-line bg-surface/60 px-4 py-12 text-center">
              <p className="text-sm font-medium text-muted">
                {isProductTab ? t("layout.articles.emptyProducts") : t("layout.articles.empty")}
              </p>
              <p className="mt-1 text-sm text-muted">{t("layout.articles.emptyHint")}</p>
            </div>
          )}

          {!loading && items.length > 0 && (
            <div className="space-y-2">
              {items.map((article) => {
                const isActive = isActiveItem(article.id);
                return (
                  <button
                    key={`${tab}-${article.id}`}
                    type="button"
                    onClick={() => handleSelect(article)}
                    title={article.title}
                    className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-start transition-colors ${
                      isActive
                        ? "border-accent/30 bg-accent-soft text-accent-hover"
                        : "border-line bg-surface text-ink hover:border-accent-line hover:bg-accent-soft"
                    }`}
                  >
                    <StatusDot status={article.status} />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">{article.title}</span>
                    {article.status && (
                      <span className="shrink-0 text-xs font-medium text-muted">{article.status}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;