import { useNavigate } from "react-router-dom";
import { t } from "../../../i18n";

export function GenerateIdeasBar({
  onGenerate,
  generating,
  disabled,
  limitMessage = t("analyze.ideasBar.limit"),
}: {
  onGenerate: () => void;
  generating: boolean;
  disabled: boolean;
  remaining: number;
  onNewAnalysis: () => void;
  limitMessage?: string;
}) {
  const navigate = useNavigate();

  return (
    <div className="border-t border-line/60 bg-surface/80">
      <div className="max-w-5xl md:max-w-6xl xl:max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-center gap-3">
        {!disabled ? (
          <button
            type="button"
            onClick={onGenerate}
            disabled={generating}
            className="bg-signal hover:bg-signal-hover rounded-2xl text-on-signal text-sm font-medium px-6 py-2.5 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-card flex items-center gap-2"
          >
            {generating ? (
              <>
                <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                {t("analyze.ideasBar.generating")}
              </>
            ) : (
              <>{t("analyze.ideasBar.cta")}</>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate("/subscription")}
            className="flex items-center gap-2 rounded-2xl bg-sunken text-muted text-sm font-medium px-6 py-2.5 cursor-pointer border border-line hover:bg-sunken hover:text-ink hover:border-accent/30 transition duration-300"
            title={limitMessage}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
            {limitMessage}
          </button>
        )}
      </div>
    </div>
  );
}
