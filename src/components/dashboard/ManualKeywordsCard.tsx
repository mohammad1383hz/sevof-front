import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { agentService, type ManualKeywordList } from "../../services/api";
import { formatNumber, t } from "../../i18n";

const toFa = (n: number) => formatNumber(n);

/** One phrase per line (or comma-separated); the API accepts at most 50 per request */
const parseKeywords = (text: string) =>
  Array.from(new Set(text.split(/[\n,،]+/).map((k) => k.trim()).filter(Boolean)));

/**
 * The site owner's target keywords, in the automation section (the same list as the WordPress plugin).
 * Auto Pilot writes an article for every phrase not yet covered, before other topics.
 */
const ManualKeywordsCard: React.FC = () => {
  const { siteId } = useParams<{ siteId: string }>();
  const [list, setList] = useState<ManualKeywordList | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    if (!siteId) return;
    const res = await agentService.manualKeywords(siteId);
    if (res.success && res.data) setList(res.data.data);
  }, [siteId]);

  useEffect(() => {
    load();
  }, [load]);

  if (!siteId) return null;

  const keywords = parseKeywords(text);
  const pending = list?.keywords.filter((k) => !k.used).length ?? 0;

  const add = async () => {
    if (keywords.length === 0 || busy) return;
    setBusy(true);
    setMessage(null);
    let added = 0;
    let lastMessage = "";
    let ok = true;
    // The API accepts at most 50 phrases per request
    for (let i = 0; i < keywords.length; i += 50) {
      const res = await agentService.addManualKeywords(siteId, keywords.slice(i, i + 50));
      if (!res.success) {
        ok = false;
        lastMessage = res.message || t("dashboard.keywords.saveFailed");
        break;
      }
      added += res.data?.data.added ?? 0;
      lastMessage = res.data?.message || "";
    }
    setMessage({ ok, text: ok && keywords.length > 50 ? t("dashboard.keywords.added", { count: added }) : lastMessage });
    if (ok) setText("");
    await load();
    setBusy(false);
  };

  const remove = async (id: number) => {
    const res = await agentService.deleteManualKeyword(siteId, id);
    if (!res.success) setMessage({ ok: false, text: res.message || t("dashboard.keywords.deleteFailed") });
    await load();
  };

  return (
    <div className="mb-4 rounded-xl border border-line/70 bg-canvas/60 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-ink">{t("dashboard.keywords.manualTitle")}</p>
        {list && (
          <span className="text-xs text-muted">
            {t("dashboard.keywords.stats", { count: toFa(list.keywords.length), max: toFa(list.max), pending: toFa(pending) })}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm leading-5 text-muted">
        {t("dashboard.keywords.body")}
      </p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder={t("dashboard.keywords.placeholder")}
        className="mt-2 w-full rounded-lg border border-line bg-surface p-2 text-sm leading-6 outline-none focus:border-accent"
        aria-label={t("dashboard.keywords.aria")}
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={add}
          disabled={busy || keywords.length === 0}
          className="rounded-lg bg-action px-4 py-2 text-sm font-medium text-on-action transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {busy ? t("dashboard.keywords.saving") : keywords.length > 0 ? t("dashboard.keywords.addCount", { count: keywords.length }) : t("dashboard.keywords.add")}
        </button>
        {message && (
          <span role="status" className={`text-xs ${message.ok ? "text-moss-700" : "text-brick-600"}`}>
            {message.text}
          </span>
        )}
      </div>

      {list && list.keywords.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {list.keywords.map((k) => (
            <li
              key={k.id}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs ${
                k.used ? "border-moss-200 bg-moss-50 text-moss-800" : "border-line bg-surface text-ink"
              }`}
            >
              <span>{k.keyword}</span>
              <span className="text-xs text-muted">{k.used ? t("dashboard.keywords.written") : t("dashboard.keywords.queued")}</span>
              <button
                type="button"
                onClick={() => remove(k.id)}
                className="text-muted hover:text-brick-600"
                aria-label={t("dashboard.keywords.remove", { keyword: k.keyword })}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ManualKeywordsCard;
