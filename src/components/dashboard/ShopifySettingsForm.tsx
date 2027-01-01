import React, { useCallback, useEffect, useId, useState } from "react";
import { Loader2 } from "lucide-react";
import { shopifyService, type ShopifyBlog, type ShopifyConnection } from "../../services/api";
import { t } from "../../i18n";

interface ShopifySettingsFormProps {
  siteId: number | string;
  connection: ShopifyConnection;
  onSaved: (connection: ShopifyConnection) => void;
}

const controlClass =
  "w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:opacity-60";

/** The last setup step: which blog new articles go to, under whose name, and whether they go live by themselves. */
const ShopifySettingsForm: React.FC<ShopifySettingsFormProps> = ({ siteId, connection, onSaved }) => {
  const id = useId();
  const [blogs, setBlogs] = useState<ShopifyBlog[] | null>(null);
  const [blogsError, setBlogsError] = useState<string | null>(null);
  const [blogId, setBlogId] = useState(connection.blog_id ?? "");
  const [author, setAuthor] = useState(connection.author_name ?? "");
  const [autoPublish, setAutoPublish] = useState(connection.auto_publish);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadBlogs = useCallback(async () => {
    setBlogsError(null);
    const res = await shopifyService.blogs(siteId);
    if (res.success && res.data) setBlogs(res.data.data);
    else setBlogsError(res.message || t("dashboard.shopify.settings.blogsFailed"));
  }, [siteId]);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  // The saved blog was deleted in Shopify: make the merchant choose instead of showing another one as selected.
  const blogMissing = blogs !== null && !blogs.some((blog) => blog.id === blogId);
  const changed = blogId !== (connection.blog_id ?? "") || author.trim() !== (connection.author_name ?? "") || autoPublish !== connection.auto_publish;

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const res = await shopifyService.updateSettings(siteId, {
      ...(blogs && !blogMissing ? { blog_id: blogId } : {}),
      author_name: author.trim() || null,
      // Sent only when changed: it also sets the publish mode of the automation settings.
      ...(autoPublish !== connection.auto_publish ? { auto_publish: autoPublish } : {}),
    });
    setSaving(false);
    if (res.success && res.data) {
      setAuthor(res.data.data.author_name ?? "");
      onSaved(res.data.data);
    } else {
      setError(res.message || t("dashboard.shopify.settings.saveFailed"));
    }
  };

  return (
    <form onSubmit={save} className="rounded-xl border border-line bg-canvas p-4">
      <h3 className="text-sm font-medium text-ink">{t("dashboard.shopify.settings.title")}</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-blog`} className="mb-1.5 block text-sm font-medium text-ink">{t("dashboard.shopify.settings.blog")}</label>
          {blogsError ? (
            <p role="alert" className="text-sm leading-relaxed text-brick-600">
              {blogsError}{" "}
              <button type="button" onClick={loadBlogs} className="font-medium underline underline-offset-2">{t("growth.gsc.retry")}</button>
            </p>
          ) : (
            <select id={`${id}-blog`} value={blogMissing ? "" : blogId} disabled={blogs === null || saving} onChange={(e) => setBlogId(e.target.value)} className={controlClass}>
              {blogs === null && <option value={blogId}>{t("common.status.loading")}</option>}
              {blogMissing && <option value="" disabled>{t("dashboard.shopify.settings.chooseBlog")}</option>}
              {blogs?.map((blog) => (
                <option key={blog.id} value={blog.id}>{blog.title}</option>
              ))}
            </select>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-author`} className="mb-1.5 block text-sm font-medium text-ink">{t("dashboard.shopify.settings.author")}</label>
          <input id={`${id}-author`} type="text" maxLength={100} value={author} disabled={saving} onChange={(e) => setAuthor(e.target.value)} placeholder={connection.default_author} className={controlClass} />
        </div>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{t("dashboard.shopify.settings.hint")}</p>
      <label className="mt-4 flex cursor-pointer items-start gap-2.5">
        <input
          type="checkbox"
          checked={autoPublish}
          disabled={saving}
          onChange={(e) => setAutoPublish(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-signal"
        />
        <span className="min-w-0">
          <span className="block text-[13px] font-medium text-ink">{t("dashboard.shopify.settings.autoPublish")}</span>
          <span className="mt-0.5 block text-xs leading-relaxed text-muted">{t("dashboard.shopify.settings.autoPublishHint")}</span>
        </span>
      </label>
      {error && <p role="alert" className="mt-2 text-sm text-brick-600">{error}</p>}
      <button
        type="submit"
        disabled={saving || !changed}
        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-action px-4 py-2 text-sm font-medium text-on-action transition-colors hover:bg-action-hover disabled:opacity-50"
      >
        {saving && <Loader2 className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" />}
        {t("dashboard.shopify.settings.save")}
      </button>
    </form>
  );
};

export default ShopifySettingsForm;
