import React from "react";

// Generic "pick a category" chip row. Used both as a filter (Catalog) and
// as a single-select field (Quote wizard) — the only difference is whether
// an "All" option is shown and what onSelect does with the value.
export default function CategoryChips({ categories, selected, onSelect, showAll = false, allLabel = "All Pieces" }) {
  return (
    <div className="flex flex-wrap gap-3">
      {showAll && (
        <button
          type="button"
          onClick={() => onSelect("all")}
          className={`font-body text-sm px-4 py-2 rounded-full transition-colors border border-line ${
            selected === "all" ? "bg-ink text-paper" : "bg-transparent text-ink"
          }`}
        >
          {allLabel}
        </button>
      )}
      {categories.map((c) => (
        <button
          type="button"
          key={c.key}
          onClick={() => onSelect(c.key)}
          className={`font-body text-sm px-4 py-2 rounded-full inline-flex items-center gap-2 transition-colors border border-line ${
            selected === c.key ? "bg-ink text-paper" : "bg-transparent text-ink"
          }`}
        >
          <c.icon size={14} /> {c.label}
        </button>
      ))}
    </div>
  );
}
