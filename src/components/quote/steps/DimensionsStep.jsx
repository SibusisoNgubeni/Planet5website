import React from "react";
import { Ruler } from "lucide-react";
import { dimensionRule } from "../../../validation/quoteValidation";

export default function DimensionsStep({ register, errors, unit, setValue }) {
  return (
    <div>
      <label className="font-body text-sm font-medium block mb-3 flex items-center gap-2">
        <Ruler size={14} /> Exact dimensions (optional)
      </label>
      <div className="grid grid-cols-3 gap-4 mb-2">
        {["width", "depth", "height"].map((k) => (
          <div key={k}>
            <p className="font-mono text-[11px] uppercase opacity-60 mb-1">{k}</p>
            <input
              {...register(k, dimensionRule)}
              placeholder="0.0"
              className="w-full rounded-sm p-3 font-mono text-sm outline-none bg-ink2 text-paper border border-line"
            />
            {errors[k] && <p className="text-xs mt-1 text-[#B5462F]">{errors[k].message}</p>}
          </div>
        ))}
      </div>
      <div className="h-6 tick-rule my-4" />
      <div className="flex gap-2">
        {["in", "cm"].map((u) => (
          <button
            type="button"
            key={u}
            onClick={() => setValue("unit", u)}
            className={`font-mono text-xs px-3 py-1.5 rounded-full border border-line ${
              unit === u ? "bg-ink text-paper" : "bg-transparent text-ink"
            }`}
          >
            {u}
          </button>
        ))}
      </div>
      <p className="font-body text-xs opacity-60 mt-4">
        Not sure yet? Leave blank — we&apos;ll confirm exact measurements during the in-home survey.
      </p>
    </div>
  );
}
