// src/components/article-generate/ArticleImagesPanel.tsx
// خروجی تصاویر مقاله کنار «کپی Markdown»: هر تصویر با نام فایل، alt، دانلود WebP و کپی alt
import React, { useState } from "react";
import { imageService } from "../../services/api";
import { copyText } from "../../utils/copyArticle";
import type { ArticleImageItem } from "../../utils/articleImages";
import { Spinner } from "./UiBits";
import { t } from "../../i18n";

function saveBlob(blob: Blob, fileName: string) {
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

const ImageRow: React.FC<{ item: ArticleImageItem }> = ({ item }) => {
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const download = async () => {
    setDownloading(true);
    setError(null);
    try {
      saveBlob(await imageService.webp(item.url), item.fileName);
    } catch {
      setError(t("growth.images.downloadFailed"));
    } finally {
      setDownloading(false);
    }
  };

  const copyAlt = async () => {
    try {
      await copyText(item.alt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(t("growth.images.copyFailed"));
    }
  };

  return (
    <li className="flex flex-col gap-2.5 rounded-xl border border-line bg-surface p-2.5 sm:flex-row sm:items-center">
      <img src={item.url} alt={item.alt} loading="lazy" className="h-16 w-full rounded-lg bg-canvas object-cover sm:h-14 sm:w-20 sm:shrink-0" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="truncate text-sm font-medium text-muted ">{item.label}</p>
        <p dir="ltr" className="truncate text-right font-mono text-sm font-medium text-ink" title={item.fileName}>
          {item.fileName}
        </p>
        <p className="text-sm leading-5 text-ink-soft">
          <span className="font-medium text-accent">alt: </span>
          {item.alt || <span className="text-muted">{t("growth.images.noAlt")}</span>}
        </p>
        {error && <p className="text-sm font-medium text-brick-600">{error}</p>}
      </div>
      <div className="flex gap-1.5 sm:flex-col">
        <button
          type="button"
          onClick={download}
          disabled={downloading}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-action px-3 py-1.5 text-sm font-medium text-on-action hover:bg-action-hover disabled:opacity-60 "
        >
          {downloading ? <Spinner className="h-3.5 w-3.5" /> : t("growth.images.download")}
        </button>
        <button
          type="button"
          onClick={copyAlt}
          disabled={!item.alt}
          className="flex-1 rounded-lg border border-line px-3 py-1.5 text-sm font-medium text-ink hover:border-accent/50 hover:text-accent disabled:opacity-40 "
        >
          {copied ? `✓ ${t("growth.images.copied")}` : t("growth.images.copyAlt")}
        </button>
      </div>
    </li>
  );
};

export const ArticleImagesPanel: React.FC<{ items: ArticleImageItem[] }> = ({ items }) => (
  <div className="mb-3 rounded-xl border border-accent/20 bg-canvas p-2.5 sm:mb-4 sm:p-3">
    <p className="mb-2 text-sm leading-5 text-ink-soft ">
      {t("growth.images.hint")}
    </p>
    <ul className="space-y-2">
      {items.map((item) => (
        <ImageRow key={item.key} item={item} />
      ))}
    </ul>
  </div>
);
