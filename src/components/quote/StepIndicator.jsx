import React from "react";
import { Check } from "lucide-react";
import { STEP_LABELS } from "../../validation/quoteValidation";

export default function StepIndicator({ step }) {
  return (
    <div className="flex items-center gap-2 mb-10 font-mono text-[11px]">
      {STEP_LABELS.map((l, i) => (
        <React.Fragment key={l}>
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center border border-line ${
                i <= step ? "bg-ink text-paper" : "bg-transparent text-ink"
              }`}
            >
              {i < step ? <Check size={12} /> : i + 1}
            </span>
            <span className="hidden sm:inline opacity-70">{l}</span>
          </div>
          {i < STEP_LABELS.length - 1 && <div className="flex-1 h-px bg-line" />}
        </React.Fragment>
      ))}
    </div>
  );
}
