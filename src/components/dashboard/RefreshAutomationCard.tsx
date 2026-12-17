import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, PenLine } from "lucide-react";
import { agentService } from "../../services/api";
import ToggleSwitch from "./ToggleSwitch";
import RefreshInstructionsCard from "./RefreshInstructionsCard";

import { t } from "../../i18n";

const getFeatures = () => [t("growth.auto.feature1"), t("growth.auto.feature2"), t("growth.auto.feature3"), t("growth.auto.feature4")];

/**
 * "Article updates" in Auto Pilot: every day one older site article (or Sevof article) that needs an update is
 * refreshed automatically, independent of "Article writing". It publishes directly or waits for approval per the same publish setting.
 */
const RefreshAutomationCard: React.FC<{ siteId: string; hasProSubscription: boolean | null }> = ({ siteId, hasProSubscription }) => {
  const navigate = useNavigate();
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [autoPublish, setAutoPublish] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    let alive = true;
    agentService.get(siteId).then((res) => {
      if (!alive) return;
      const s = res.success ? res.data?.data : undefined;
      setEnabled(!!s?.refresh_enabled);
      setAutoPublish(s?.default_publish_status === "publish");
    });
    return () => {
      alive = false;
    };
  }, [siteId]);

  const toggle = async (next: boolean) => {
    if (next && hasProSubscription === false) {
      navigate("/subscription");
      return;
    }
    setBusy(true);
    setError(null);
    const res = await agentService.update(siteId, { refresh_enabled: next });
    setBusy(false);
    if (!res.success) {
      if (res.status === 402) {
        navigate("/subscription", { state: { reason: res.message } });
        return;
      }
      setError(res.message || t("growth.auto.saveFailed"));
      return;
    }
    setEnabled(!!res.data?.data?.refresh_enabled);
  };

  return (
    <div className="rounded-2xl border border-[#E4E5F0] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEDFF] text-[#5B47FB]">
            <PenLine size={18} strokeWidth={2.5} />
          </span>
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 font-bold text-[#0D0F23]">
              {t("growth.auto.title")}
              {enabled && <span className="rounded-md bg-[#EFEDFF] px-2 py-0.5 text-[11px] font-bold text-[#4935E0]">{t("growth.auto.on")}</span>}
            </h2>
            <p className="mt-1 max-w-xl text-xs leading-6 text-[#6C7193]">
              {t("growth.auto.body")}{" "}
              {autoPublish ? t("growth.auto.bodyPublish") : t("growth.auto.bodyReview")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowSettings((v) => !v)}
            aria-expanded={showSettings}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
              showSettings ? "border-[#5B47FB]/40 bg-[#EFEDFF] text-[#5B47FB]" : "border-[#E4E5F0] text-[#0D0F23] hover:text-[#5B47FB]"
            }`}
          >
            {t("growth.auto.settings")}
          </button>
          {hasProSubscription === false ? (
            <button
              type="button"
              onClick={() => navigate("/subscription")}
              className="inline-flex items-center gap-1 rounded-lg bg-[#5B47FB] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#4935E0]"
            >
              <Lock size={12} strokeWidth={2.5} />
              {t("growth.auto.upgrade")}
            </button>
          ) : busy || enabled === null ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#E4E5F0] border-t-[#5B47FB] motion-reduce:animate-none" />
          ) : (
            <ToggleSwitch checked={enabled} onChange={toggle} label={t("growth.auto.toggleAria")} />
          )}
        </div>
      </div>

      <ul className="mt-3 flex flex-wrap gap-2">
        {getFeatures().map((f) => (
          <li key={f} className="rounded-lg bg-[#F3F2FB] px-2.5 py-1 text-[11px] font-bold text-[#3B3F5C]">
            {f}
          </li>
        ))}
      </ul>

      {error && <p className="mt-3 text-xs text-[#B3453A]">{error}</p>}

      {showSettings && (
        <div className="mt-4">
          <RefreshInstructionsCard siteId={siteId} />
        </div>
      )}

      <button
        type="button"
        onClick={() => navigate(`/sites/${siteId}/past-articles`)}
        className="mt-4 text-xs font-bold text-[#5B47FB] hover:underline"
      >
        {t("growth.auto.seeArticles")}
      </button>
    </div>
  );
};

export default RefreshAutomationCard;
