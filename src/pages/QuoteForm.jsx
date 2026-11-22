import React from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PRODUCTS } from "../data/products";
import { STEP_LABELS } from "../validation/quoteValidation";
import { useQuoteWizardSteps } from "../hooks/useQuoteWizardSteps";
import { useFileAttachments } from "../hooks/useFileAttachments";
import { useQuoteSubmit } from "../hooks/useQuoteSubmit";
import StepIndicator from "../components/quote/StepIndicator";
import ProjectStep from "../components/quote/steps/ProjectStep";
import DimensionsStep from "../components/quote/steps/DimensionsStep";
import ContactStep from "../components/quote/steps/ContactStep";
import ReviewStep from "../components/quote/steps/ReviewStep";
import QuoteConfirmation from "../components/quote/QuoteConfirmation";

export default function QuoteForm() {
  useSeo({ title: "Free Quote | Custom Furniture, Kitchens & Renovations in Rustenburg | Planet 5", description: "Request a free quote from Planet 5 for custom furniture, kitchen cabinets, wardrobes, tiling or renovations in Rustenburg and the North West.", path: "/quote" });
  const [searchParams] = useSearchParams();
  const preset = PRODUCTS.find((p) => p.id === searchParams.get("product"));
  const { files, inputRef, openPicker, onFiles } = useFileAttachments();
  const { status, reference, submit } = useQuoteSubmit();

  const {
    register, watch, setValue, trigger, handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      category: preset ? preset.category : "furniture",
      layout: preset ? `Interested in the ${preset.name}.` : "",
      width: "", depth: "", height: "", unit: "cm",
      name: "", email: "", phone: "",
    },
  });

  const { step, next, back, isFirst, isLast } = useQuoteWizardSteps(trigger);
  const data = watch();

  const onSubmit = (formData) => submit({ ...formData, files });

  if (status === "success") {
    return <QuoteConfirmation reference={reference} email={data.email} />;
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="max-w-2xl mx-auto px-6 md:px-10 py-14">
        <p className="font-mono text-xs uppercase tracking-[0.25em] mb-3 text-walnut">Free quote</p>
        <h1 className="font-display text-4xl mb-8">Tell us about your project.</h1>

        <StepIndicator step={step} />

        <form onSubmit={handleSubmit(onSubmit)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <ProjectStep register={register} errors={errors} category={data.category} setValue={setValue} />
              )}
              {step === 1 && (
                <DimensionsStep register={register} errors={errors} unit={data.unit} setValue={setValue} />
              )}
              {step === 2 && (
                <ContactStep
                  register={register}
                  errors={errors}
                  files={files}
                  inputRef={inputRef}
                  openPicker={openPicker}
                  onFiles={onFiles}
                />
              )}
              {step === 3 && <ReviewStep data={data} files={files} />}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-10">
            <button
              type="button"
              onClick={back}
              disabled={isFirst}
              className="font-body text-sm px-5 py-2.5 rounded-full disabled:opacity-30 inline-flex items-center gap-2 border border-line"
            >
              <ChevronLeft size={15} /> Back
            </button>
            {!isLast ? (
              <button
                type="button"
                onClick={next}
                className="font-body text-sm px-6 py-2.5 rounded-full inline-flex items-center gap-2 bg-ink text-paper"
              >
                Continue <ChevronRight size={15} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={status === "submitting"}
                className="font-body text-sm px-6 py-2.5 rounded-full inline-flex items-center gap-2 bg-brass text-ink disabled:opacity-60"
              >
                {status === "submitting" ? "Submitting…" : "Submit Request"} <Check size={15} />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
