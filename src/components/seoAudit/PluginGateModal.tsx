import React, { useEffect } from "react";
import { fa } from "../dashboard/refreshLabels";
import { AiOrb } from "./AgentRunPanel";
import { t } from "../../i18n";
import { tx } from "../../i18n/rich";

const PLUGIN_URL = "/downloads/wordpress-plugin.zip";

export type GateMode = "connect" | "update" | "plan";

const Step: React.FC<{ n: number; title: string; children?: React.ReactNode }> = ({ n, title, children }) => (
  <li className="flex gap-3">
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-signal-soft text-xs font-semibold text-signal-text">{fa(n)}</span>
    <div className="min-w-0 pt-0.5">
      <p className="text-sm font-semibold text-ink">{title}</p>
      {children && <div className="mt-1 text-sm leading-6 text-muted">{children}</div>}
    </div>
  </li>
);

/**
 * Before "treatment": if the site isn't connected, the plugin is outdated or a plan is needed,
 * the user sees exactly what to do so the AI can fix the issues on the site.
 */
const PluginGateModal: React.FC<{
  mode: GateMode;
  potential: number;
  currentVersion?: string | null;
  requiredVersion: string;
  onConnect: () => void;
  onPlans: () => void;
  onClose: () => void;
}> = ({ mode, potential, currentVersion, requiredVersion, onConnect, onPlans, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const title =
    mode === "connect" ? t("doctor.gate.connectTitle") : mode === "update" ? t("doctor.gate.updateTitle") : t("doctor.gate.planTitle");

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-3 sm:items-center" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="gate-title" className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-surface shadow-float" onClick={(e) => e.stopPropagation()}>
        <div className="bg-night theme-dark flex items-center gap-3 p-4 text-white">
          <AiOrb size="h-12 w-12" working={false} />
          <div className="min-w-0 flex-1">
            <p id="gate-title" className="text-sm font-semibold leading-6">
              {title}
            </p>
            {potential > 0 && <p className="text-sm opacity-80">{t("doctor.gate.after", { count: fa(potential) })}</p>}
          </div>
          <button type="button" onClick={onClose} className="self-start text-xl leading-none opacity-70 hover:opacity-100" aria-label={t("doctor.gate.close")}>
            ×
          </button>
        </div>

        <div className="overflow-auto p-5">
          {mode === "plan" ? (
            <div className="space-y-3 text-sm leading-6 text-ink-soft">
              <p>{t("doctor.gate.planIntro")}</p>
              <ul className="space-y-1.5">
                <li>{t("doctor.gate.plan1")}</li>
                <li>{t("doctor.gate.plan2")}</li>
                <li>{t("doctor.gate.plan3")}</li>
                <li>{t("doctor.gate.plan4")}</li>
              </ul>
            </div>
          ) : (
            <>
              <p className="mb-4 text-sm leading-6 text-muted">
                {t("doctor.gate.needPlugin")}
                {mode === "update" && (
                  <>
                    {" "}
                    {tx("doctor.gate.version", { current: <b dir="ltr">{currentVersion ?? "?"}</b>, required: <b dir="ltr">{requiredVersion}</b> })}
                  </>
                )}
              </p>
              <ol className="space-y-3">
                <Step n={1} title={mode === "update" ? t("doctor.gate.downloadNew") : t("doctor.gate.download")}>
                  <a href={PLUGIN_URL} download className="mt-1 inline-block rounded-xl bg-action px-4 py-2 text-sm font-semibold text-on-action hover:bg-action-hover">
                    {t("doctor.gate.downloadButton")}
                  </a>
                </Step>
                <Step n={2} title={t("doctor.gate.install")}>
                  {t("doctor.gate.installBody")}
                  {mode === "update" && t("doctor.gate.installReplace")}
                </Step>
                {mode === "connect" && (
                  <Step n={3} title={t("doctor.gate.connect")}>
                    {t("doctor.gate.connectBody")}
                  </Step>
                )}
                <Step n={mode === "connect" ? 4 : 3} title={t("doctor.gate.back")}>
                  {t("doctor.gate.backBody")}
                </Step>
              </ol>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-sunken p-4">
          {mode === "connect" ? (
            <button type="button" onClick={onConnect} className="bg-signal flex-1 rounded-lg px-4 py-3 text-sm font-semibold text-on-signal hover:bg-signal-hover">
              {t("doctor.gate.goConnect")}
            </button>
          ) : mode === "plan" ? (
            <button type="button" onClick={onPlans} className="bg-signal flex-1 rounded-lg px-4 py-3 text-sm font-semibold text-on-signal hover:bg-signal-hover">
              {t("doctor.gate.plans")}
            </button>
          ) : (
            <a href={PLUGIN_URL} download className="bg-signal flex-1 rounded-2xl px-4 py-3 text-center text-sm font-semibold text-on-signal hover:bg-signal-hover">
              {t("doctor.gate.downloadLatest")}
            </a>
          )}
          <button type="button" onClick={onClose} className="rounded-2xl border border-line px-4 py-3 text-sm font-medium text-ink-soft hover:bg-sunken">
            {t("doctor.gate.later")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PluginGateModal;
