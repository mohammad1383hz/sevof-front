import { useEffect, useState } from "react";
import { agentService } from "../../services/api";
import { formatNumber, t } from "../../i18n";

const MAX = 3000;


/**
 * The site owner's own guidelines for article updates: sent to the AI on every update (manual or automatic)
 * and placed above the general rules, except the image/link/table lock and the ban on made-up stats and prices.
 */
export default function RefreshInstructionsCard({ siteId }: { siteId: string }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [saved, setSaved] = useState("");
  const [showDate, setShowDate] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    let alive = true;
    agentService.get(siteId).then((res) => {
      if (!alive) return;
      const s = res.success ? res.data?.data : undefined;
      setText(s?.refresh_instructions ?? "");
      setSaved(s?.refresh_instructions ?? "");
      setShowDate(s?.refresh_show_updated_date !== false);
      setOpen(!!s?.refresh_instructions);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [siteId]);

  const save = async (patch: { refresh_instructions?: string | null; refresh_show_updated_date?: boolean }) => {
    setSaving(true);
    setMessage(null);
    const res = await agentService.update(siteId, patch);
    setSaving(false);
    if (!res.success) {
      setMessage({ ok: false, text: res.message || t("growth.auto.saveFailed") });
      return;
    }
    const s = res.data?.data;
    setText(s?.refresh_instructions ?? "");
    setSaved(s?.refresh_instructions ?? "");
    setShowDate(s?.refresh_show_updated_date !== false);
    setMessage({ ok: true, text: t("growth.instructions.saved") });
  };

  return (
    <div className="rounded-2xl border border-[#E4E5F0]/70 bg-white p-3 text-[11px] leading-6 text-[#3B3F5C] sm:text-xs">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-2 text-start font-bold text-[#0D0F23]" aria-expanded={open}>
        <span>
          {t("growth.instructions.title")} {saved ? <span className="ms-1 rounded-full bg-[#4935E0]/10 px-2 py-0.5 text-[10px] text-[#4935E0]">{t("growth.instructions.on")}</span> : null}
        </span>
        <span aria-hidden>{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="mt-2 space-y-2">
          <p>
            {t("growth.instructions.body")}
          </p>
          <label htmlFor="refresh-instructions" className="sr-only">
            {t("growth.instructions.title")}
          </label>
          <textarea
            id="refresh-instructions"
            value={text}
            disabled={loading}
            maxLength={MAX}
            rows={7}
            placeholder={t("growth.instructions.example")}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl border border-[#E4E5F0] bg-[#FAFAFE] p-2 text-[12px] leading-6 text-[#0D0F23] outline-none focus:border-[#4935E0]"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] text-[#6C7193]">
              {formatNumber(text.length)} / {formatNumber(MAX)}
            </span>
            <div className="flex gap-2">
              {saved && (
                <button type="button" disabled={saving} onClick={() => save({ refresh_instructions: null })} className="rounded-xl border border-[#E4E5F0] px-3 py-1.5 disabled:opacity-50">
                  {t("growth.instructions.remove")}
                </button>
              )}
              <button
                type="button"
                disabled={saving || loading || text.trim() === saved.trim()}
                onClick={() => save({ refresh_instructions: text.trim() || null })}
                className="rounded-xl bg-[#4935E0] px-3 py-1.5 font-bold text-white disabled:opacity-50"
              >
                {saving ? t("growth.instructions.saving") : t("growth.instructions.save")}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={showDate} disabled={saving || loading} onChange={(e) => save({ refresh_show_updated_date: e.target.checked })} />
            <span>{t("growth.instructions.showDate")}</span>
          </label>

          {message && (
            <p role="status" className={message.ok ? "text-[#4935E0]" : "text-red-700"}>
              {message.text}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
