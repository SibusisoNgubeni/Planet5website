import React from "react";
import { Ruler } from "lucide-react";
import DimensionReadout from "../shared/DimensionReadout";

export default function SizeSelector({ sizes, selected, onSelect }) {
  const showDims = selected.w > 0;
  return (
    <div className="mb-7">
      <p className="font-body text-sm font-medium mb-3 flex items-center gap-2">
        <Ruler size={14} /> Size — {selected.label}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {sizes.map((s) => (
          <button
            key={s.label}
            onClick={() => onSelect(s)}
            className={`font-mono text-xs px-3 py-2 rounded-sm transition-colors border border-line ${
              s.label === selected.label ? "bg-ink text-paper" : "bg-transparent text-ink"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      {showDims && <DimensionReadout width={selected.w} depth={selected.d} height={selected.h} unit={'"'} />}
    </div>
  );
}
