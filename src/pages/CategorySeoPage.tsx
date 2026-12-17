import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import DOMPurify from "dompurify";
import { useParams } from "react-router-dom";
import {
  AlertTriangle,
  BarChart3,
  Check,
  CheckCircle2,
  Crown,
  FolderTree,
  Loader2,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import Layout from "../components/Layout";
import { t, tMaybe, formatDate, formatNumber } from "../i18n";
import { CATEGORY_SEO_LIMITS, categorySeoService } from "../services/api";
import type {
  CategorySeoDetail,
  CategorySeoField,
  CategorySeoItem,
  CategorySeoLimits,
  CategorySeoQuery,
  CategorySeoResult,
  CategorySeoStatus,
  CategorySeoSyncStatus,
  CategorySeoTaxonomy,
  CategorySeoTerm,
  CategorySeoUpdateRequest,
} from "../services/api";

const POLL_MS = 4000;

/** Display order = TaxonomySeoOptimization::FIELDS order in the backend */
const FIELD_ORDER: CategorySeoField[] = [
  "intro",
  "description",
  "faq",
  "seo_title",
  "meta_description",
  "focus_keyword",
];

/** Shopify collections have no focus keyword field, so it is never offered for approval there. */
const fieldsFor = (taxonomy?: string | null): CategorySeoField[] =>
  FIELD_ORDER.filter((f) => !(taxonomy === "shopify_collection" && f === "focus_keyword"));

const TAXONOMY_KEYS: Record<string, string> = {
  shopify_collection: "collections",
  product_cat: "productCategories",
  product_brand: "brand",
  "pwb-brand": "brand",
  yith_product_brand: "brand",
  product_tag: "productTag",
  category: "postCategories",
  post_tag: "postTag",
};

/** The API sends English labels; show them in the UI language. */
const taxonomyLabel = (taxonomy: string | null | undefined, fallback: string | null | undefined): string =>
  taxonomy && TAXONOMY_KEYS[taxonomy] ? t(`category.taxonomy.${TAXONOMY_KEYS[taxonomy]}`) : fallback || taxonomy || "";

const fieldLabel = (field: CategorySeoField): string => tMaybe(`category.field.${field}`, field);

/** Shopify keeps intro, text and FAQ together in the collection description, so its hints differ. */
const fieldHint = (field: CategorySeoField, taxonomy?: string | null): string | null =>
  field === "intro" || field === "description" || field === "faq"
    ? t(taxonomy === "shopify_collection" ? `category.hintShopify.${field}` : `category.hint.${field}`)
    : null;

const STATUS_LABEL = (status: CategorySeoStatus): string => tMaybe(`category.status.${status}`, status);

const STATUS_META: Record<CategorySeoStatus, { style: string }> = {
  pending: { style: "bg-gray-100 text-gray-500" },
  analyzing: { style: "bg-[#EDE3CF] text-[#B08D57]" },
  ready: { style: "bg-[#EFEDFF] text-[#5B47FB]" },
  approved: { style: "bg-[#EDE3CF] text-[#B08D57]" },
  published: { style: "bg-[#5B47FB] text-white" },
  failed: { style: "bg-rose-50 text-rose-600" },
};

const FILTERS = ["all", "no_text", "has_text", "optimized"];

const SORTS = ["items", "impressions", "name"];

const fa = (n: number): string => formatNumber(n);

const safeHtml = (html: string | null | undefined): string =>
  DOMPurify.sanitize(html ?? "", {
    ALLOWED_TAGS: ["p", "h2", "h3", "ul", "ol", "li", "strong", "em", "b", "i", "br", "a"],
    ALLOWED_ATTR: ["href"],
  }).replace(/<a /g, '<a target="_blank" rel="noopener noreferrer" ');

const words = (html: string | null | undefined): number =>
  (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

const isRunning = (i: CategorySeoItem): boolean =>
  i.status === "pending" || i.status === "analyzing" || (i.status === "approved" && i.wp_sync_status !== "failed");

/** A field the model produced (an empty value means it was not produced) */
function hasValue(result: CategorySeoResult | null, field: CategorySeoField): boolean {
  const value = result?.[field as keyof CategorySeoResult];

  return Array.isArray(value) ? value.length > 0 : typeof value === "string" && value.trim() !== "";
}

const CategorySeoPage: React.FC = () => {
  const { siteId = "" } = useParams<{ siteId: string }>();

  // Category list
  const [terms, setTerms] = useState<CategorySeoTerm[]>([]);
  const [taxonomies, setTaxonomies] = useState<CategorySeoTaxonomy[]>([]);
  const [taxonomy, setTaxonomy] = useState<string>("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("items");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limits, setLimits] = useState<CategorySeoLimits | null>(null);
  const [sync, setSync] = useState<CategorySeoSyncStatus | null>(null);
  const [unavailable, setUnavailable] = useState<string | null>(null);
  const [hasSearchConsole, setHasSearchConsole] = useState(true);
  const [loadingTerms, setLoadingTerms] = useState(true);

  // Selection and start
  const [selected, setSelected] = useState<number[]>([]);
  const [prompt, setPrompt] = useState("");
  const [starting, setStarting] = useState(false);

  // Results
  const [items, setItems] = useState<CategorySeoItem[]>([]);
  const [loadingItems, setLoadingItems] = useState(true);

  // Modals
  const [queriesFor, setQueriesFor] = useState<CategorySeoTerm | null>(null);
  const [queries, setQueries] = useState<CategorySeoQuery[]>([]);
  const [pickedQueries, setPickedQueries] = useState<string[]>([]);
  const [loadingQueries, setLoadingQueries] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);

  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const toastTimer = useRef<number | null>(null);

  const say = useCallback((kind: "ok" | "err", text: string) => {
    if (!text) return;

    setToast({ kind, text });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 6000);
  }, []);

  const loadTerms = useCallback(
    async (opts: { silent?: boolean } = {}) => {
      if (!siteId) return;
      if (!opts.silent) setLoadingTerms(true);

      const res = await categorySeoService.terms(siteId, {
        taxonomy: taxonomy || undefined,
        search: search || undefined,
        filter,
        sort,
        page,
      });

      setLoadingTerms(false);

      if (!res.success || !res.data) {
        say("err", res.message || t("category.msg.loadFailed"));
        return;
      }

      setTerms(res.data.data);
      setTaxonomies(res.data.taxonomies);
      setTaxonomy((current) => current || (res.data as { taxonomy: string }).taxonomy);
      setLastPage(res.data.meta.last_page);
      setTotal(res.data.meta.total);
      setLimits(res.data.limits);
      setSync(res.data.sync);
      setUnavailable(res.data.unavailable_reason);
      setHasSearchConsole(res.data.has_search_console);
    },
    [siteId, taxonomy, search, filter, sort, page, say],
  );

  const loadItems = useCallback(
    async (opts: { silent?: boolean } = {}) => {
      if (!siteId) return;
      if (!opts.silent) setLoadingItems(true);

      const res = await categorySeoService.list(siteId);
      setLoadingItems(false);

      if (res.success && res.data) setItems(res.data.data);
    },
    [siteId],
  );

  useEffect(() => {
    void loadTerms();
  }, [loadTerms]);

  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  // Polling while an item is being written or sent
  const running = items.some(isRunning);

  useEffect(() => {
    if (!running) return;

    const id = window.setInterval(() => void loadItems({ silent: true }), POLL_MS);

    return () => window.clearInterval(id);
  }, [running, loadItems]);

  // Polling the list sync status
  const syncState = sync?.state;

  useEffect(() => {
    if (syncState !== "running") return;

    const id = window.setInterval(async () => {
      const res = await categorySeoService.syncTermsStatus(siteId);

      if (!res.success || !res.data) return;

      setSync(res.data.sync);

      if (res.data.sync.state !== "running") {
        void loadTerms({ silent: true });

        if (res.data.sync.state === "failed") say("err", res.data.sync.error || t("category.msg.syncFailed"));
      }
    }, POLL_MS);

    return () => window.clearInterval(id);
  }, [syncState, siteId, loadTerms, say]);

  const toggle = (id: number) =>
    setSelected((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));

  const startSync = async () => {
    const res = await categorySeoService.syncTerms(siteId);

    if (!res.success) {
      say("err", res.message || t("category.msg.syncFailed"));
      return;
    }

    setSync({ state: "running" });
    say("ok", res.data?.message || t("category.msg.syncStarted"));
  };

  const openQueries = async (term: CategorySeoTerm) => {
    setQueriesFor(term);
    setQueries([]);
    setPickedQueries([]);
    setLoadingQueries(true);

    const res = await categorySeoService.queries(siteId, term.id);
    setLoadingQueries(false);

    if (!res.success || !res.data) {
      say("err", res.message || t("category.msg.queriesFailed"));
      return;
    }

    setQueries(res.data.data);
    setPickedQueries(res.data.data.map((q) => q.query));
  };

  const start = async (termIds: number[], picked?: string[]) => {
    if (termIds.length === 0) return;

    setStarting(true);

    const res = await categorySeoService.start(siteId, {
      term_ids: termIds,
      queries: termIds.length === 1 && picked && picked.length > 0 ? picked : undefined,
      custom_prompt: termIds.length === 1 && prompt.trim() ? prompt.trim() : undefined,
    });

    setStarting(false);

    if (!res.success) {
      say("err", res.message || t("category.msg.startFailed"));
      return;
    }

    say("ok", res.data?.message || t("category.msg.started"));
    setSelected([]);
    setPrompt("");
    setQueriesFor(null);
    void loadItems({ silent: true });
    void loadTerms({ silent: true });
  };

  const isFree = limits?.is_free ?? false;
  const quotaLeft = limits?.remaining ?? null;
  const tooMany = isFree && quotaLeft !== null && selected.length > quotaLeft;

  const selectedTerm = useMemo(
    () => (selected.length === 1 ? terms.find((term) => term.id === selected[0]) ?? null : null),
    [selected, terms],
  );

  // activeView is this page, not "info"; otherwise "Content SEO" would also look active in the sidebar
  return (
    <Layout activeView="category-seo" onChangeView={() => {}} siteId={siteId}>
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#EFEDFF] text-[#5B47FB] flex items-center justify-center shrink-0">
            <FolderTree className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg font-black text-gray-900">{t("category.page.title")}</h1>
            <p className="text-sm text-gray-500 mt-1 leading-6">
              {t("category.page.intro")}
            </p>
          </div>
        </div>

        {unavailable && (
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
            <p className="leading-6">{unavailable}</p>
          </div>
        )}

        {isFree && limits && (
          <div className="flex flex-col gap-3 rounded-2xl border border-[#B08D57]/30 bg-[#EDE3CF]/50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3 min-w-0">
              <Crown className="w-4 h-4 mt-0.5 text-[#B08D57] shrink-0" />
              <p className="text-xs leading-6 text-[#5B4A33]">
                {t("category.page.freeTrial", { count: fa(limits.free_limit ?? 0) })}
                {quotaLeft !== null && t("category.page.freeLeft", { count: fa(quotaLeft) })}.
              </p>
            </div>
          </div>
        )}

        {/* Category list */}
        <section className="rounded-2xl border border-[#E4E5F0] bg-white">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#F3F2FB] px-4 py-3">
            <h2 className="text-sm font-black text-gray-900 me-auto">
              {t("category.page.list")} {total > 0 && <span className="font-normal text-gray-400">({fa(total)})</span>}
            </h2>
            <span className="text-[11px] text-gray-400">
              {syncState === "running"
                ? t("category.page.reading")
                : sync?.last_synced_at
                  ? t("category.page.lastSynced", { date: formatDate(sync.last_synced_at) })
                  : t("category.page.neverSynced")}
            </span>
            <button
              type="button"
              onClick={() => void startSync()}
              disabled={syncState === "running" || !!unavailable}
              className="flex items-center gap-1.5 rounded-lg border border-[#E4E5F0] px-3 py-1.5 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB] disabled:opacity-50"
            >
              {syncState === "running" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              {t("category.page.syncButton")}
            </button>
          </div>

          {taxonomies.length > 0 && (
            <div className="flex flex-wrap gap-1.5 px-4 pt-3">
              {taxonomies.map((tx) => (
                <button
                  key={tx.taxonomy}
                  type="button"
                  onClick={() => {
                    setTaxonomy(tx.taxonomy);
                    setPage(1);
                    setSelected([]);
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold ${
                    taxonomy === tx.taxonomy
                      ? "bg-[#5B47FB] text-white"
                      : "bg-[#F3F2FB] text-[#3B3F5C] hover:bg-[#E6E5F1]"
                  }`}
                >
                  <Tag className="w-3 h-3" />
                  {taxonomyLabel(tx.taxonomy, tx.label)}
                  <span className="opacity-70">{fa(tx.count)}</span>
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 px-4 py-3">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={t("category.page.search")}
                className="w-full rounded-xl border border-[#E4E5F0] bg-white py-2 pe-3 ps-9 text-xs outline-none focus:border-[#5B47FB]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFilter(f);
                    setPage(1);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${
                    filter === f ? "bg-[#3B3F5C] text-white" : "bg-[#F3F2FB] text-[#3B3F5C] hover:bg-[#E6E5F1]"
                  }`}
                >
                  {t(`category.filter.${f}`)}
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-[#E4E5F0] bg-white px-2 py-2 text-[11px] font-bold text-[#3B3F5C] outline-none"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>
                  {t(`category.sort.${s}`)}
                </option>
              ))}
            </select>
          </div>

          {!hasSearchConsole && (
            <p className="mx-4 mb-3 rounded-xl bg-[#F3F2FB] px-3 py-2 text-[11px] leading-6 text-[#5A5F80]">
              {t("category.page.noGsc")}
            </p>
          )}

          {loadingTerms ? (
            <div className="flex items-center justify-center gap-2 py-10 text-xs text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin" /> {t("category.page.loading")}
            </div>
          ) : terms.length === 0 ? (
            <p className="px-4 py-10 text-center text-xs text-gray-400">
              {t("category.page.empty")}
            </p>
          ) : (
            <ul className="divide-y divide-[#F3F2FB]">
              {terms.map((term) => (
                <li key={term.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(term.id)}
                    onChange={() => toggle(term.id)}
                    disabled={!!unavailable}
                    className="h-4 w-4 accent-[#5B47FB]"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {term.url ? (
                        <a
                          href={term.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="truncate text-xs font-bold text-gray-900 hover:text-[#5B47FB]"
                        >
                          {term.name}
                        </a>
                      ) : (
                        <span className="truncate text-xs font-bold text-gray-900">{term.name}</span>
                      )}
                      {term.published && (
                        <span className="rounded-md bg-[#5B47FB] px-1.5 py-0.5 text-[10px] font-bold text-white">
                          {t("category.page.written")}
                        </span>
                      )}
                      {!term.published && term.in_progress && (
                        <span className="rounded-md bg-[#EDE3CF] px-1.5 py-0.5 text-[10px] font-bold text-[#B08D57]">
                          {t("category.page.inProgress")}
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-500">
                      <span>{t("category.page.products", { count: term.items_count })}</span>
                      <span className={term.description_words < 60 ? "font-bold text-rose-600" : ""}>
                        {term.description_words === 0 ? t("category.page.noText") : t("category.page.words", { count: term.description_words })}
                      </span>
                      {!term.has_seo_title && <span className="text-rose-600">{t("category.page.noSeoTitle")}</span>}
                      {!term.has_meta_description && <span className="text-rose-600">{t("category.page.noMeta")}</span>}
                      {term.impressions !== null && (
                        <span className="flex items-center gap-1 text-[#3B3F5C]">
                          <BarChart3 className="w-3 h-3" />
                          {t("category.page.impressions", { count: term.impressions })}
                          {term.position !== null && t("category.page.position", { count: fa(Math.round(term.position)) })}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => void openQueries(term)}
                    className="rounded-lg border border-[#E4E5F0] px-2.5 py-1.5 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]"
                  >
                    {t("category.page.googleSearches")}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {lastPage > 1 && (
            <div className="flex items-center justify-center gap-2 border-t border-[#F3F2FB] px-4 py-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-[#E4E5F0] px-2.5 py-1 text-[11px] disabled:opacity-40"
              >
                {t("category.page.prev")}
              </button>
              <span className="text-[11px] text-gray-500">
                {t("category.page.pageOf", { page: fa(page), last: fa(lastPage) })}
              </span>
              <button
                type="button"
                disabled={page >= lastPage}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-[#E4E5F0] px-2.5 py-1 text-[11px] disabled:opacity-40"
              >
                {t("category.page.next")}
              </button>
            </div>
          )}

          {selected.length > 0 && (
            <div className="space-y-3 border-t border-[#F3F2FB] bg-[#FAFAFE] px-4 py-3">
              {selectedTerm && (
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={2}
                  maxLength={1000}
                  placeholder={t("category.page.promptPlaceholder", { name: selectedTerm.name })}
                  className="w-full rounded-xl border border-[#E4E5F0] bg-white px-3 py-2 text-xs outline-none focus:border-[#5B47FB]"
                />
              )}

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-[#3B3F5C] me-auto">
                  {t("category.page.selected", { count: selected.length })}
                  {tooMany && <span className="text-rose-600">{t("category.page.tooMany")}</span>}
                </span>

                {selectedTerm && (
                  <button
                    type="button"
                    onClick={() => void openQueries(selectedTerm)}
                    className="rounded-xl border border-[#E4E5F0] px-3 py-2 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]"
                  >
                    {t("category.page.pickQueries")}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void start(selected)}
                  disabled={starting || tooMany || !!unavailable}
                  className="flex items-center gap-1.5 rounded-xl bg-[#5B47FB] px-4 py-2 text-[11px] font-black text-white hover:bg-[#4935E0] disabled:opacity-50"
                >
                  {starting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  {t("category.page.write")}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Results */}
        <section className="rounded-2xl border border-[#E4E5F0] bg-white">
          <div className="flex items-center gap-2 border-b border-[#F3F2FB] px-4 py-3">
            <h2 className="text-sm font-black text-gray-900">{t("category.page.results")}</h2>
            {running && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B08D57]" />}
            <button
              type="button"
              onClick={() => void loadItems()}
              className="ms-auto rounded-lg border border-[#E4E5F0] px-2.5 py-1 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]"
            >
              {t("category.page.refresh")}
            </button>
          </div>

          {loadingItems ? (
            <div className="flex items-center justify-center gap-2 py-10 text-xs text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin" /> {t("category.page.loading")}
            </div>
          ) : items.length === 0 ? (
            <p className="px-4 py-10 text-center text-xs text-gray-400">
              {t("category.page.noResults")}
            </p>
          ) : (
            <ul className="divide-y divide-[#F3F2FB]">
              {items.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-xs font-bold text-gray-900">{item.term.name ?? "—"}</span>
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${STATUS_META[item.status].style}`}
                      >
                        {STATUS_LABEL(item.status)}
                      </span>
                      {item.term.label && <span className="text-[10px] text-gray-400">{taxonomyLabel(item.term.taxonomy, item.term.label)}</span>}
                    </div>

                    {item.error && <p className="mt-1 text-[11px] leading-5 text-rose-600">{item.error}</p>}
                    {item.publish_error && (
                      <p className="mt-1 text-[11px] leading-5 text-amber-700">{item.publish_error}</p>
                    )}

                    {item.status === "ready" && item.missing_fields.length > 0 && (
                      <p className="mt-1 text-[11px] text-gray-500">
                        {t("category.page.missing", { fields: item.missing_fields.map((f) => fieldLabel(f)).join(", ") })}
                      </p>
                    )}
                  </div>

                  {item.status === "failed" ? (
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await categorySeoService.retry(siteId, item.id);
                        say(res.success ? "ok" : "err", res.message || "");
                        void loadItems({ silent: true });
                      }}
                      className="flex items-center gap-1.5 rounded-lg border border-[#E4E5F0] px-2.5 py-1.5 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> {t("category.page.retry")}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDetailId(item.id)}
                      disabled={item.status === "pending" || item.status === "analyzing"}
                      className="rounded-lg bg-[#F3F2FB] px-3 py-1.5 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#E6E5F1] disabled:opacity-50"
                    >
                      {item.status === "published" ? t("category.page.view") : t("category.page.review")}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {queriesFor && (
        <QueriesModal
          term={queriesFor}
          queries={queries}
          loading={loadingQueries}
          picked={pickedQueries}
          starting={starting}
          onTogglePick={(q) =>
            setPickedQueries((current) => (current.includes(q) ? current.filter((x) => x !== q) : [...current, q]))
          }
          onClose={() => setQueriesFor(null)}
          onStart={() => void start([queriesFor.id], pickedQueries)}
        />
      )}

      {detailId && (
        <DetailModal
          siteId={siteId}
          id={detailId}
          onClose={() => setDetailId(null)}
          onDone={() => {
            setDetailId(null);
            void loadItems({ silent: true });
            void loadTerms({ silent: true });
          }}
          say={say}
        />
      )}

      {toast && (
        <div
          role="status"
          className={`fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 rounded-xl px-4 py-2 text-xs font-bold shadow-lg ${
            toast.kind === "ok" ? "bg-[#5B47FB] text-white" : "bg-rose-600 text-white"
          }`}
        >
          {toast.text}
        </div>
      )}
    </Layout>
  );
};

/* ------------------------------------------------------------------ */
/*  Search Console queries modal                                       */
/* ------------------------------------------------------------------ */

const QueriesModal: React.FC<{
  term: CategorySeoTerm;
  queries: CategorySeoQuery[];
  loading: boolean;
  picked: string[];
  starting: boolean;
  onTogglePick: (query: string) => void;
  onClose: () => void;
  onStart: () => void;
}> = ({ term, queries, loading, picked, starting, onTogglePick, onClose, onStart }) => (
  <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4">
    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white sm:rounded-2xl">
      <div className="sticky top-0 flex items-center gap-2 border-b border-[#F3F2FB] bg-white px-4 py-3">
        <h3 className="text-sm font-black text-gray-900">{t("category.queries.title", { name: term.name })}</h3>
        <button type="button" onClick={onClose} className="ms-auto rounded-lg p-1 text-gray-400 hover:bg-[#F3F2FB]">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3 px-4 py-4">
        <p className="text-[11px] leading-6 text-gray-500">
          {t("category.queries.intro")}
        </p>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-8 text-xs text-gray-400">
            <Loader2 className="w-4 h-4 animate-spin" /> {t("category.page.loading")}
          </div>
        ) : queries.length === 0 ? (
          <p className="rounded-xl bg-[#F3F2FB] px-3 py-3 text-[11px] leading-6 text-[#5A5F80]">
            {t("category.queries.none")}
          </p>
        ) : (
          <ul className="divide-y divide-[#F3F2FB] rounded-xl border border-[#E4E5F0]">
            {queries.map((q) => (
              <li key={q.query} className="flex items-center gap-3 px-3 py-2">
                <input
                  type="checkbox"
                  checked={picked.includes(q.query)}
                  onChange={() => onTogglePick(q.query)}
                  className="h-4 w-4 accent-[#5B47FB]"
                />
                <span className="min-w-0 flex-1 truncate text-xs text-gray-800">{q.query}</span>
                <span className="shrink-0 text-[10px] text-gray-500">
                  {t("category.queries.stats", { impressions: fa(q.impressions), clicks: fa(q.clicks) })}
                  {q.position !== null && t("category.page.position", { count: fa(Math.round(q.position)) })}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="sticky bottom-0 flex items-center gap-2 border-t border-[#F3F2FB] bg-white px-4 py-3">
        <span className="text-[11px] text-gray-500 me-auto">{t("category.queries.picked", { count: picked.length })}</span>
        <button
          type="button"
          onClick={onStart}
          disabled={starting}
          className="flex items-center gap-1.5 rounded-xl bg-[#5B47FB] px-4 py-2 text-[11px] font-black text-white hover:bg-[#4935E0] disabled:opacity-50"
        >
          {starting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          {t("category.queries.start")}
        </button>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Preview, edit and approve modal                                    */
/* ------------------------------------------------------------------ */

const DetailModal: React.FC<{
  siteId: string;
  id: string;
  onClose: () => void;
  onDone: () => void;
  say: (kind: "ok" | "err", text: string) => void;
}> = ({ siteId, id, onClose, onDone, say }) => {
  const [detail, setDetail] = useState<CategorySeoDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState<CategorySeoUpdateRequest>({});
  const [approved, setApproved] = useState<CategorySeoField[]>([]);
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let alive = true;

    void (async () => {
      const res = await categorySeoService.show(siteId, id);

      if (!alive) return;

      setLoading(false);

      if (!res.success || !res.data) {
        say("err", res.message || t("category.msg.readFailed"));
        onClose();
        return;
      }

      const data = res.data.data;

      setDetail(data);
      // Default: every produced field is ticked
      setApproved(fieldsFor(data.term.taxonomy).filter((f) => hasValue(data.proposed, f)));
    })();

    return () => {
      alive = false;
    };
  }, [siteId, id, onClose, say]);

  const proposed = detail?.proposed ?? null;
  const published = detail?.status === "published";

  const text = (field: CategorySeoField): string => {
    const drafted = draft[field as keyof CategorySeoUpdateRequest];

    if (typeof drafted === "string") return drafted;

    const value = proposed?.[field as keyof CategorySeoResult];

    return typeof value === "string" ? value : "";
  };

  const faqRows = (): { question: string; answer: string }[] =>
    draft.faq ?? (Array.isArray(proposed?.faq) ? (proposed?.faq as { question: string; answer: string }[]) : []);

  const save = async (): Promise<boolean> => {
    if (Object.keys(draft).length === 0) return true;

    setSaving(true);
    const res = await categorySeoService.update(siteId, id, draft);
    setSaving(false);

    if (!res.success) {
      say("err", res.message || t("category.msg.saveFailed"));
      return false;
    }

    const next = res.data?.data.proposed;

    setDetail((current) => (current && next ? { ...current, proposed: next } : current));
    setDraft({});

    return true;
  };

  const send = async () => {
    if (approved.length === 0) {
      say("err", t("category.msg.pickOne"));
      return;
    }

    setSending(true);

    if (!(await save())) {
      setSending(false);
      return;
    }

    const res = await categorySeoService.approve(siteId, id, approved);
    setSending(false);

    if (!res.success) {
      say("err", res.message || t("category.msg.sendFailed"));
      return;
    }

    say("ok", res.message || t("category.msg.sending"));
    onDone();
  };

  const toggleApprove = (field: CategorySeoField) =>
    setApproved((current) => (current.includes(field) ? current.filter((f) => f !== field) : [...current, field]));

  const maxLengthOf = (field: CategorySeoField): number => {
    if (field === "intro") return CATEGORY_SEO_LIMITS.intro;
    if (field === "seo_title") return CATEGORY_SEO_LIMITS.seo_title;
    if (field === "meta_description") return CATEGORY_SEO_LIMITS.meta_description;

    return CATEGORY_SEO_LIMITS.focus_keyword;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white sm:rounded-2xl">
        <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-[#F3F2FB] bg-white px-4 py-3">
          <h3 className="truncate text-sm font-black text-gray-900">
            {detail?.term.name ?? "…"}
            {detail?.term.label && (
              <span className="ms-2 text-[11px] font-normal text-gray-400">{taxonomyLabel(detail.term.taxonomy, detail.term.label)}</span>
            )}
          </h3>
          <button type="button" onClick={onClose} className="ms-auto rounded-lg p-1 text-gray-400 hover:bg-[#F3F2FB]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {loading || !detail ? (
          <div className="flex items-center justify-center gap-2 py-16 text-xs text-gray-400">
            <Loader2 className="w-4 h-4 animate-spin" /> {t("category.page.loading")}
          </div>
        ) : (
          <div className="space-y-4 px-4 py-4">
            {published && (
              <div className="flex items-start gap-2 rounded-xl border border-[#5B47FB]/30 bg-[#EFEDFF] px-3 py-2 text-[11px] leading-6 text-[#5B47FB]">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                {t("category.detail.published")}
              </div>
            )}

            {proposed?.uncovered_queries && proposed.uncovered_queries.length > 0 && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-6 text-amber-800">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  {t("category.detail.uncovered", { list: proposed.uncovered_queries.join(", ") })}
                </span>
              </div>
            )}

            {proposed?.needs_seller_input && proposed.needs_seller_input.length > 0 && (
              <div className="rounded-xl bg-[#F3F2FB] px-3 py-2 text-[11px] leading-6 text-[#5A5F80]">
                {t("category.detail.sellerInput", { list: proposed.needs_seller_input.join(", ") })}
              </div>
            )}

            {detail.current.description && (
              <details className="rounded-xl border border-[#E4E5F0]">
                <summary className="cursor-pointer px-3 py-2 text-[11px] font-bold text-[#3B3F5C]">
                  {t("category.detail.current", { count: words(detail.current.description) })}
                </summary>
                <div
                  className="max-w-none px-3 py-2 text-[11px] leading-6 text-gray-600"
                  dangerouslySetInnerHTML={{ __html: safeHtml(detail.current.description) }}
                />
              </details>
            )}

            {fieldsFor(detail.term.taxonomy).filter((field) => hasValue(proposed, field)).map((field) => (
              <div key={field} className="rounded-xl border border-[#E4E5F0]">
                <label className="flex items-start gap-2 border-b border-[#F3F2FB] px-3 py-2">
                  {!published && (
                    <input
                      type="checkbox"
                      checked={approved.includes(field)}
                      onChange={() => toggleApprove(field)}
                      className="mt-0.5 h-4 w-4 accent-[#5B47FB]"
                    />
                  )}
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-gray-900">
                      {fieldLabel(field)}
                      {proposed?.edited_fields?.includes(field) && (
                        <span className="ms-2 rounded bg-[#EDE3CF] px-1.5 py-0.5 text-[10px] font-bold text-[#B08D57]">
                          {t("category.detail.yourEdit")}
                        </span>
                      )}
                    </span>
                    {fieldHint(field, detail.term.taxonomy) && (
                      <span className="mt-0.5 block text-[10px] leading-5 text-gray-400">{fieldHint(field, detail.term.taxonomy)}</span>
                    )}
                  </span>
                </label>

                <div className="space-y-2 px-3 py-3">
                  {field === "faq" ? (
                    <FaqEditor
                      rows={faqRows()}
                      readOnly={published}
                      onChange={(rows) => setDraft((d) => ({ ...d, faq: rows }))}
                    />
                  ) : field === "description" ? (
                    <>
                      <textarea
                        value={text("description")}
                        readOnly={published}
                        onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
                        rows={12}
                        maxLength={CATEGORY_SEO_LIMITS.description}
                        className="w-full rounded-lg border border-[#E4E5F0] bg-white px-3 py-2 font-mono text-[11px] leading-6 outline-none focus:border-[#5B47FB]"
                      />
                      <details className="rounded-lg bg-[#FAFAFE] px-3 py-2">
                        <summary className="cursor-pointer text-[11px] font-bold text-[#3B3F5C]">
                          {t("category.detail.preview", { count: words(text("description")) })}
                        </summary>
                        <div
                          className="mt-2 max-w-none text-xs leading-7 text-gray-700 [&_a]:text-[#5B47FB] [&_a]:underline [&_h2]:mt-3 [&_h2]:font-black [&_h3]:mt-2 [&_h3]:font-bold [&_li]:list-disc [&_ul]:ps-5"
                          dangerouslySetInnerHTML={{ __html: safeHtml(text("description")) }}
                        />
                      </details>
                    </>
                  ) : (
                    <>
                      <textarea
                        value={text(field)}
                        readOnly={published}
                        onChange={(e) => setDraft((d) => ({ ...d, [field]: e.target.value }))}
                        rows={field === "intro" ? 3 : 2}
                        maxLength={maxLengthOf(field)}
                        className="w-full rounded-lg border border-[#E4E5F0] bg-white px-3 py-2 text-xs leading-6 outline-none focus:border-[#5B47FB]"
                      />
                      <div className="flex flex-wrap items-center gap-2 text-[10px] text-gray-400">
                        <span>{t("category.detail.chars", { count: text(field).length })}</span>
                        {field === "seo_title" && <span>{t("category.detail.titleTip")}</span>}
                        {field === "meta_description" && <span>{t("category.detail.metaTip")}</span>}
                        {field === "seo_title" && detail.current.seo_title && (
                          <span className="truncate">{t("category.detail.currentOnSite", { value: detail.current.seo_title })}</span>
                        )}
                        {field === "focus_keyword" && detail.current.focus_keyword && (
                          <span className="truncate">{t("category.detail.currentOnSite", { value: detail.current.focus_keyword })}</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && detail && !published && (
          <div className="sticky bottom-0 flex flex-wrap items-center gap-2 border-t border-[#F3F2FB] bg-white px-4 py-3">
            <span className="text-[11px] text-gray-500 me-auto">{t("category.detail.ticked", { count: approved.length })}</span>
            <button
              type="button"
              onClick={() => void save()}
              disabled={saving || Object.keys(draft).length === 0}
              className="rounded-xl border border-[#E4E5F0] px-3 py-2 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB] disabled:opacity-50"
            >
              {saving ? "…" : t("category.detail.save")}
            </button>
            <button
              type="button"
              onClick={() => void send()}
              disabled={sending || approved.length === 0}
              className="flex items-center gap-1.5 rounded-xl bg-[#5B47FB] px-4 py-2 text-[11px] font-black text-white hover:bg-[#4935E0] disabled:opacity-50"
            >
              {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              {t("category.detail.approve")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const FaqEditor: React.FC<{
  rows: { question: string; answer: string }[];
  readOnly: boolean;
  onChange: (rows: { question: string; answer: string }[]) => void;
}> = ({ rows, readOnly, onChange }) => (
  <div className="space-y-2">
    {rows.map((row, index) => (
      <div key={index} className="rounded-lg border border-[#F3F2FB] bg-[#FAFAFE] px-3 py-2">
        <input
          value={row.question}
          readOnly={readOnly}
          maxLength={CATEGORY_SEO_LIMITS.faq_question}
          onChange={(e) => onChange(rows.map((r, i) => (i === index ? { ...r, question: e.target.value } : r)))}
          className="w-full bg-transparent text-xs font-bold text-gray-900 outline-none"
        />
        <textarea
          value={row.answer}
          readOnly={readOnly}
          rows={3}
          maxLength={CATEGORY_SEO_LIMITS.faq_answer}
          onChange={(e) => onChange(rows.map((r, i) => (i === index ? { ...r, answer: e.target.value } : r)))}
          className="mt-1 w-full bg-transparent text-[11px] leading-6 text-gray-600 outline-none"
        />
        {!readOnly && (
          <button
            type="button"
            onClick={() => onChange(rows.filter((_, i) => i !== index))}
            className="text-[10px] font-bold text-rose-600 hover:underline"
          >
            {t("category.detail.removeQuestion")}
          </button>
        )}
      </div>
    ))}

    {!readOnly && rows.length < CATEGORY_SEO_LIMITS.faq_items && (
      <button
        type="button"
        onClick={() => onChange([...rows, { question: "", answer: "" }])}
        className="rounded-lg border border-dashed border-[#E4E5F0] px-3 py-1.5 text-[11px] font-bold text-[#3B3F5C] hover:bg-[#F3F2FB]"
      >
        {t("category.detail.addQuestion")}
      </button>
    )}
  </div>
);

export default CategorySeoPage;
