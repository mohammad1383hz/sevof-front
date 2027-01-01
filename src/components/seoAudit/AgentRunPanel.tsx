import React, { useEffect, useRef, useState } from "react";
import { fa } from "../dashboard/refreshLabels";
import type { SeoAgentPlan, SeoAgentRun } from "../../services/api";
import { Spinner, TreatmentStepper, scoreColor } from "./shared";
import { t } from "../../i18n";
import { Eye, FileText, Heading1, Image as ImageIcon, Languages, Ruler, Stethoscope, Tag, Type, Wrench, type LucideIcon } from "lucide-react";

const STEP_ICON: Record<string, LucideIcon> = {
  site_visibility: Eye,
  seo_essentials: Wrench,
  site_identity: Tag,
  meta_title: Type,
  meta_description: FileText,
  image_alt: ImageIcon,
  h1_demote: Heading1,
  arabic_chars: Languages,
  image_dimensions: Ruler,
};

const StepIcon: React.FC<{ type: string; className?: string }> = ({ type, className = "h-4 w-4" }) => {
  const Icon = STEP_ICON[type] ?? Wrench;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
};

/** The doctor's mark on dark headers; the ring turns only while the agent is working. */
export const AiOrb: React.FC<{ size?: string; working?: boolean }> = ({ size = "h-16 w-16", working = true }) => (
  <div className={`relative flex ${size} shrink-0 items-center justify-center`} aria-hidden="true">
    <span className="absolute inset-0 rounded-full border-2 border-white/15" />
    {working && <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-signal motion-reduce:animate-none" />}
    <Stethoscope className="h-5 w-5 text-white" strokeWidth={1.5} />
  </div>
);

const TypingDots: React.FC = () => (
  <span className="inline-flex gap-0.5 align-middle" aria-hidden="true">
    {[0, 1, 2].map((i) => (
      <span key={i} className="h-1 w-1 animate-bounce rounded-full bg-current motion-reduce:animate-none" style={{ animationDelay: `${i * 0.15}s` }} />
    ))}
  </span>
);

/** A number that counts up from the previous value to the new one. */
const CountUp: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const [value, setValue] = useState(from);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setValue(Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [from, to]);
  return <>{fa(value)}</>;
};

/** Confirmation dialog: the agent's plan before it starts. */
export const AgentPlanDialog: React.FC<{ plan: SeoAgentPlan; busy: boolean; onConfirm: () => void; onClose: () => void }> = ({ plan, busy, onConfirm, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-3 sm:items-center" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="agent-plan-title" className="w-full max-w-lg overflow-hidden rounded-2xl bg-surface shadow-float" onClick={(e) => e.stopPropagation()}>
        <div className="bg-night theme-dark flex items-center gap-3 p-4 text-white">
          <AiOrb size="h-12 w-12" />
          <div>
            <p id="agent-plan-title" className="text-sm font-semibold">{t("doctor.run.planTitle")}</p>
            <p className="text-sm opacity-80">{t("doctor.run.planSub", { count: plan.total })}</p>
          </div>
        </div>
        <ol className="max-h-[50vh] space-y-2 overflow-auto p-4">
          {plan.steps.map((s, i) => (
            <li key={s.type} className="flex items-center gap-3 rounded-xl bg-surface p-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sunken text-muted"><StepIcon type={s.type} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-ink">
                  {fa(i + 1)}. {s.title}
                </span>
                <span className="text-xs text-muted">{s.ai ? t("doctor.run.withAi") : t("doctor.run.noAi")}</span>
              </span>
              <span className="shrink-0 text-xs font-semibold text-accent">{fa(s.count)}</span>
            </li>
          ))}
        </ol>
        <div className="space-y-3 border-t border-sunken p-4">
          <ul className="space-y-1 text-sm leading-5 text-muted">
            <li>{t("doctor.run.keepsBackup")}</li>
            <li>{t("doctor.run.rescanAfter")}</li>
            {plan.manual > 0 && <li>{t("doctor.run.manualLeft", { count: plan.manual })}</li>}
          </ul>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={onConfirm}
              className="bg-signal flex-1 rounded-lg px-4 py-3 text-sm font-semibold text-on-signal shadow-card transition hover:bg-signal-hover disabled:opacity-60"
            >
              {busy ? t("doctor.run.starting") : t("doctor.run.start")}
              {plan.credit > 0 && <span className="block text-xs font-normal opacity-85">{t("doctor.run.aboutCredits", { count: fa(Math.ceil(plan.credit)) })}</span>}
            </button>
            <button type="button" onClick={onClose} className="rounded-2xl border border-line px-4 py-3 text-sm font-medium text-ink-soft hover:bg-sunken">
              {t("doctor.run.later")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/** The agent at work, or the result of its work. */
const AgentRunPanel: React.FC<{
  run: SeoAgentRun;
  busy: boolean;
  onRevert: () => void;
  onStop: () => void;
  onPlans: () => void;
  onDismiss?: () => void;
}> = ({ run, busy, onRevert, onStop, onPlans, onDismiss }) => {
  const logRef = useRef<HTMLOListElement>(null);
  const [showLog, setShowLog] = useState(false);
  // The current item finishes before it stops; until then the button stays on "Stopping"
  const [stopping, setStopping] = useState(false);
  useEffect(() => {
    if (run.status !== "running") setStopping(false);
  }, [run.status]);
  const working = run.status === "running" || run.status === "verifying" || run.status === "reverting";
  const percent = run.total ? Math.round(((run.done + run.failed + (run.skipped ?? 0)) / run.total) * 100) : 0;

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [run.log.length, showLog]);

  const headline =
    run.status === "running"
      ? t("doctor.run.running")
      : run.status === "verifying"
        ? t("doctor.run.verifying")
        : run.status === "reverting"
          ? t("doctor.run.reverting")
          : run.status === "reverted"
            ? t("doctor.run.reverted")
            : run.status === "no_credit"
              ? t("doctor.run.noCredit")
              : run.status === "failed"
                ? t("doctor.run.failed")
                : run.status === "stopped"
                  ? t("doctor.run.stopped")
                : t("doctor.run.done");

  const before = run.score_before ?? 0;
  const after = run.score_after;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      <style>{`@keyframes agentIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
      <div className="bg-night theme-dark flex items-center gap-4 p-4 text-white sm:p-5">
        <AiOrb working={working} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold sm:text-base">{headline}</p>
          {run.current && run.status === "running" ? (
            <p className="mt-1 truncate text-sm opacity-90 ">
              {run.current.title} — <span dir="auto">{run.current.where}</span> <TypingDots />
            </p>
          ) : (
            <p className="mt-1 text-sm opacity-80">
              {t("doctor.run.applied", { count: run.done })}{run.failed ? t("doctor.run.notDone", { count: fa(run.failed) }) : ""}{run.skipped ? t("doctor.run.skipped", { count: fa(run.skipped) }) : ""}
            </p>
          )}
          {working && (
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
              <div className="bg-signal h-full rounded-full transition duration-700" style={{ width: `${run.status === "verifying" ? 100 : percent}%` }} />
            </div>
          )}
        </div>
        {run.status === "running" && (
          <button
            type="button"
            disabled={stopping}
            onClick={() => {
              setStopping(true);
              onStop();
            }}
            className="flex shrink-0 items-center gap-1.5 self-center rounded-xl border border-white/30 bg-white/10 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20 disabled:cursor-wait disabled:opacity-70"
          >
            <span className="h-2.5 w-2.5 rounded-sm bg-current" aria-hidden="true" />
            {stopping ? t("doctor.run.stopping") : t("doctor.run.stop")}
          </button>
        )}
        {onDismiss && !working && (
          <button type="button" onClick={onDismiss} className="self-start text-lg leading-none opacity-70 hover:opacity-100" aria-label={t("doctor.run.close")}>
            ×
          </button>
        )}
      </div>

      {run.status !== "reverting" && run.status !== "reverted" && (
        <div className="border-b border-sunken bg-surface px-4 py-3 sm:px-8">
          <TreatmentStepper
            states={run.status === "running" ? ["done", "active", "active"] : run.status === "verifying" ? ["done", "done", "active"] : ["done", "done", "done"]}
            notes={[t("doctor.run.finished"), t("doctor.run.ofTotal", { done: fa(run.done), total: fa(run.total) }), run.status === "verifying" ? t("doctor.run.rescan") : run.status === "running" ? t("doctor.run.parallel") : run.status === "stopped" ? t("doctor.run.stoppedNote") : t("doctor.run.onSite")]}
          />
        </div>
      )}

      {run.status === "done" && after != null && (
        <div className="flex flex-wrap items-center justify-center gap-6 border-b border-sunken p-5 text-center">
          <div>
            <p className="text-sm text-muted">{t("doctor.run.before")}</p>
            <p className="text-3xl font-semibold tabular-nums" style={{ color: scoreColor(before) }}>
              {fa(before)}
            </p>
          </div>
          <span className="rtl:-scale-x-100 text-2xl text-muted" aria-hidden="true">
            →
          </span>
          <div>
            <p className="text-sm text-muted">{t("doctor.run.after")}</p>
            <p className="text-5xl font-semibold tabular-nums" style={{ color: scoreColor(after) }}>
              <CountUp from={before} to={after} />
            </p>
          </div>
          {after > before && <p className="w-full text-sm font-semibold text-accent">{t("doctor.run.improved", { count: fa(after - before) })}</p>}
        </div>
      )}

      <div className="grid gap-3 p-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <ol className="space-y-2">
          {run.steps.map((s) => {
            const done = (s.done ?? 0) + (s.failed ?? 0) + (s.skipped ?? 0);
            const active = run.status === "running" && run.current?.type === s.type;
            const finished = done >= s.count;
            return (
              <li key={s.type} className={`flex items-center gap-2.5 rounded-xl p-2 ${active ? "bg-sunken" : ""}`}>
                {finished ? (
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${s.failed && !s.done ? "bg-brick-600 text-white" : "bg-signal text-on-signal"}`}>
                    {s.failed && !s.done ? "!" : "✓"}
                  </span>
                ) : active ? (
                  <Spinner className="h-6 w-6" />
                ) : (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-muted"><StepIcon type={s.type} className="h-3.5 w-3.5" /></span>
                )}
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-xs font-medium ${!finished && !active ? "text-muted" : "text-ink"}`}>{s.title}</span>
                  <span className="text-xs text-muted">
                    {t("doctor.run.ofTotal", { done: fa(s.done ?? 0), total: fa(s.count) })}
                    {s.failed ? t("doctor.run.notDone", { count: fa(s.failed) }) : ""}
                    {s.skipped ? t("doctor.run.skipped", { count: fa(s.skipped) }) : ""}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="rounded-2xl bg-surface p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-ink-soft">{t("doctor.run.log")}</p>
            {!working && (
              <button type="button" onClick={() => setShowLog((v) => !v)} className="text-sm font-medium text-muted hover:underline">
                {showLog ? t("doctor.run.less") : t("doctor.run.all")}
              </button>
            )}
          </div>
          <ol ref={logRef} className={`space-y-1.5 overflow-auto ${working || showLog ? "max-h-72" : "max-h-32"}`} aria-live="polite">
            {run.log.map((l, i) => (
              <li key={`${l.at}-${i}`} className="flex gap-2 text-sm leading-5" style={{ animation: "agentIn .35s ease-out" }}>
                <span className={`mt-0.5 shrink-0 ${l.status === "success" ? "text-accent" : l.status === "error" ? "text-brick-600" : l.status === "skip" ? "text-muted" : "text-moss-600"}`} aria-hidden="true">
                  {l.status === "success" ? "✓" : l.status === "error" ? "✗" : l.status === "skip" ? "–" : "✦"}
                </span>
                <span className={`min-w-0 ${l.status === "skip" ? "text-muted" : "text-ink-soft"}`}>{l.text}</span>
              </li>
            ))}
            {run.status === "running" && (
              <li className="flex items-center gap-2 text-sm text-ink-soft">
                <span aria-hidden="true">✦</span> {t("doctor.run.working")} <TypingDots />
              </li>
            )}
          </ol>
        </div>
      </div>

      {!working && (
        <div className="flex flex-wrap items-center gap-2 border-t border-sunken px-4 py-3">
          {run.status === "no_credit" && (
            <button type="button" onClick={onPlans} className="rounded-xl bg-action px-4 py-2 text-sm font-semibold text-on-action hover:bg-action-hover">
              {t("doctor.run.recharge")}
            </button>
          )}
          {run.can_revert && (
            <button type="button" disabled={busy} onClick={onRevert} className="rounded-xl border border-line px-4 py-2 text-sm font-medium text-ink-soft hover:bg-sunken disabled:opacity-60">
              {t("doctor.run.revertAll")}
            </button>
          )}
          {run.error && <p className="text-sm text-brick-600">{run.error}</p>}
        </div>
      )}
    </div>
  );
};

export default AgentRunPanel;
