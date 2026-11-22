import React from "react";
import { CATEGORIES } from "../../../data/categories";
import CategoryChips from "../../shared/CategoryChips";
import { layoutRules } from "../../../validation/quoteValidation";

export default function ProjectStep({ register, errors, category, setValue }) {
  return (
    <div>
      <label className="font-body text-sm font-medium block mb-3">Project category</label>
      <div className="mb-6">
        <CategoryChips
          categories={CATEGORIES}
          selected={category}
          onSelect={(key) => setValue("category", key)}
        />
      </div>
      <label className="font-body text-sm font-medium block mb-2">
        Describe the layout &amp; goals
      </label>
      <textarea
        {...register("layout", layoutRules)}
        rows={5}
        placeholder="Your town or suburb (e.g. Cashan, Rustenburg), room sizes, style, must-haves…"
        className="w-full rounded-sm p-4 font-body text-sm outline-none bg-ink2 text-paper border border-line"
      />
      {errors.layout && <p className="text-xs mt-2 text-[#B5462F]">{errors.layout.message}</p>}
    </div>
  );
}
