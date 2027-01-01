import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { t } from "../i18n";

interface Question {
  title: string;
  confirmLabel: string;
  /** Red button: something is removed or taken down. */
  danger?: boolean;
}

/**
 * The app's own "are you sure?" in place of window.confirm.
 * `const [ask, confirmDialog] = useConfirm()`, render `confirmDialog`, then `if (!(await ask({ … }))) return;`
 */
export const useConfirm = (): [(question: Question) => Promise<boolean>, React.ReactNode] => {
  const [question, setQuestion] = useState<Question | null>(null);
  const answer = useRef<((yes: boolean) => void) | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const ask = useCallback(
    (next: Question) =>
      new Promise<boolean>((resolve) => {
        answer.current?.(false);
        answer.current = resolve;
        setQuestion(next);
      }),
    []
  );

  const finish = (yes: boolean) => {
    answer.current?.(yes);
    answer.current = null;
    setQuestion(null);
  };

  // A native modal dialog: it holds the focus, closes with Escape and gives the focus back.
  useEffect(() => {
    if (question && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [question]);

  // Leaving the screen counts as "no".
  useEffect(() => () => answer.current?.(false), []);

  return [
    ask,
    question && (
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => finish(false)}
        // Escape closes only this dialog, not the screen behind it.
        onKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => e.target === e.currentTarget && finish(false)}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-line bg-surface p-0 text-start text-ink shadow-float backdrop:bg-black/40"
      >
        <div className="p-6">
          <h2 id={titleId} className="text-base font-medium leading-7 text-ink">{question.title}</h2>
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => finish(false)} className="h-10 rounded-lg px-4 text-sm font-medium text-ink transition-colors hover:bg-sunken">
              {t("common.actions.cancel")}
            </button>
            <button
              type="button"
              onClick={() => finish(true)}
              className={`h-10 rounded-lg px-4 text-sm font-medium transition-colors ${question.danger ? "bg-brick-600 text-white hover:bg-brick-700" : "bg-action text-on-action hover:bg-action-hover"}`}
            >
              {question.confirmLabel}
            </button>
          </div>
        </div>
      </dialog>
    ),
  ];
};
