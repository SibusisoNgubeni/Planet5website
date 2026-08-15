import React from "react";

export default function FinishSelector({ finishes, selected, onSelect }) {
  return (
    <div className="mb-7">
      <p className="font-body text-sm font-medium mb-3">Finish — {selected.name}</p>
      <div className="flex gap-3">
        {finishes.map((f) => (
          <button
            key={f.name}
            onClick={() => onSelect(f)}
            className="w-10 h-10 rounded-full transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: f.hex,
              boxShadow:
                f.name === selected.name
                  ? "0 0 0 2px #F4EFE4, 0 0 0 4px #AC7C4A"
                  : "0 0 0 1px rgba(21,19,15,0.12)",
            }}
            aria-label={f.name}
            title={f.name}
          />
        ))}
      </div>
    </div>
  );
}
