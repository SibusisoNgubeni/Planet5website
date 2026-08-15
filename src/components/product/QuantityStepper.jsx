import React from "react";
import { Minus, Plus } from "lucide-react";

export default function QuantityStepper({ qty, onChange }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <p className="font-body text-sm font-medium">Quantity</p>
      <div className="flex items-center gap-3 font-mono">
        <button
          onClick={() => onChange(Math.max(1, qty - 1))}
          className="w-7 h-7 rounded-full flex items-center justify-center border border-line"
        >
          <Minus size={13} />
        </button>
        <span>{qty}</span>
        <button
          onClick={() => onChange(qty + 1)}
          className="w-7 h-7 rounded-full flex items-center justify-center border border-line"
        >
          <Plus size={13} />
        </button>
      </div>
    </div>
  );
}
