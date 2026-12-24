import { useEffect, useState } from "react";
import { wordpressService } from "../../services/api";
import { t } from "../../i18n";

// Where a site's articles are published (WordPress or Shopify).
// Shared by the article and product-article publish bars, on desktop and mobile.

export type PublishProvider = "wordpress" | "shopify";

export const providerCopy = (provider: PublishProvider) => {
  const name = provider === "wordpress" ? "WordPress" : "Shopify";
  return {
    name,
    connect: t("article.publish.connect", { platform: name }),
    notConnected: t("article.publish.notConnected", { platform: name }),
    publish: t("article.publish.publishTo", { platform: name }),
    update: t("article.publish.updateOn", { platform: name }),
    remove: t("article.publish.removeFrom", { platform: name }),
    draft: t("article.publish.draftOn", { platform: name }),
    view: `${t("article.publish.viewOn", { platform: name })} ↗`,
  };
};

type ArticleMeta = {
  wp_post_id?: number | string | null;
  wp_sync_status?: "not_synced" | "syncing" | "synced" | "failed" | null;
  wp_permalink?: string | null;
  shopify_article_id?: string | null;
  shopify_url?: string | null;
  publish_status?: "draft" | "published" | null;
};

const getMeta = (article: object) => article as ArticleMeta;

/** The article's id and link at the target. wp_sync_status and publish_status are shared by both targets. */
export const getRemoteInfo = (article: object, provider: PublishProvider) => {
  const m = getMeta(article);
  const remoteId = provider === "shopify" ? m.shopify_article_id : m.wp_post_id;
  const remoteUrl = provider === "shopify" ? m.shopify_url : m.wp_permalink;

  const alreadySynced = Boolean(remoteId) && m.wp_sync_status === "synced";
  const isDraft = alreadySynced && m.publish_status === "draft";

  return { alreadySynced, isDraft, remoteUrl: remoteUrl ?? null };
};

/** The site's target and whether it is connected (null while checking). */
export const usePublishTarget = (siteId: number | string, article: object, providerProp?: PublishProvider) => {
  const [state, setState] = useState<{ connected: boolean | null; backendProvider: PublishProvider | null }>({
    connected: null,
    backendProvider: null,
  });

  useEffect(() => {
    if (!siteId) return;
    let cancelled = false;

    wordpressService.show(siteId).then((res) => {
      if (cancelled) return;
      if (!res.success) {
        // A failed request says nothing about the target: keep the one we know instead of assuming WordPress.
        setState((s) => ({ ...s, connected: false }));
        return;
      }
      // The backend answers "shopify" only when the site has a connected store.
      const isShopify = res.data?.provider === "shopify";
      setState({
        backendProvider: isShopify ? "shopify" : "wordpress",
        connected: isShopify || res.data?.data?.status === "connected",
      });
    });

    return () => {
      cancelled = true;
    };
  }, [siteId]);

  const guessed = providerProp ?? (getMeta(article).shopify_article_id ? "shopify" : "wordpress");

  return { provider: state.backendProvider ?? guessed, connected: state.connected };
};
