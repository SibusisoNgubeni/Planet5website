import React from "react";
import { CATEGORIES } from "../../data/categories";
import CategoryChips from "../shared/CategoryChips";

export default function CategoryFilterBar({ activeCategory, onSelect, resultCount }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-3">
      <CategoryChips categories={CATEGORIES} selected={activeCategory} onSelect={onSelect} showAll />
      <div className="flex-1" />
      <p className="font-mono text-xs opacity-60">
        {resultCount} result{resultCount !== 1 ? "s" : ""}
      </p>
    </div>
  );
}
