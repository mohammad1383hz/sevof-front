// src/components/article-generate/StepTimeline.tsx
import React from "react";
import type { Article } from "../../types";
import { STEPS } from "./constants";
import { activeStepIndex } from "./helpers";
import { CheckIcon, Spinner } from "./UiBits";

export const StepTimeline: React.FC<{ article: Article }> = ({ article }) => {
  const active = activeStepIndex(article);
  const failed = article.status === "failed";
  const completed = article.status === "completed";

  return (
    <div className="rounded-2xl border border-line bg-surface shadow-card p-5">
      <div className="flex items-start justify-between gap-1">
        {STEPS.map((step, i) => {
          const isDone = completed || i < active;
          const isActive = !completed && i === active;
          const isFailedHere = failed && i === active;

          return (
            <React.Fragment key={step.key}>
              <div className="flex flex-col items-center gap-2 min-w-0 flex-1">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors ${
 isFailedHere
 ? "border-brick-500 bg-brick-50 text-brick-600"
 : isDone
 ? "border-signal bg-signal text-on-signal"
 : isActive
 ? "border-signal bg-accent-soft text-accent"
 : "border-line bg-surface text-muted"
 }`}
                >
                  {isFailedHere ? "!" : isDone ? <CheckIcon /> : isActive ? <Spinner /> : i + 1}
                </div>
                <div className="text-center">
                  <div
                    className={`text-sm font-medium ${
 isFailedHere ? "text-brick-600" : isDone || isActive ? "text-ink" : "text-muted"
 }`}
                  >
                    {step.label}
                  </div>
                  <div className="text-sm text-muted mt-0.5 hidden sm:block">{step.hint}</div>
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`mt-4 h-0.5 flex-1 rounded-full ${
                    completed || i < active ? "bg-signal" : "bg-line"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};