import { useState } from "react";
import { STEP_FIELDS } from "../validation/quoteValidation";

// Pure step-navigation concern: which step we're on, and whether we're
// allowed to advance. Field-level validation itself lives in react-hook-form
// (wired up in the page); this hook only orchestrates moving between steps.
export function useQuoteWizardSteps(trigger) {
  const [step, setStep] = useState(0);

  const next = async () => {
    const valid = await trigger(STEP_FIELDS[step]);
    if (valid) setStep((s) => Math.min(STEP_FIELDS.length - 1, s + 1));
    return valid;
  };

  const back = () => setStep((s) => Math.max(0, s - 1));

  return { step, next, back, isFirst: step === 0, isLast: step === STEP_FIELDS.length - 1 };
}
