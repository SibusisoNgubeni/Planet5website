import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { fmt } from "../../utils/format";

export default function CartLineItem({ item, onQtyChange, onRemove }) {
  return (
    <div className="flex gap-4">
      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-sm shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-body text-sm font-medium truncate">{item.name}</p>
        <p className="font-mono text-[11px] opacity-60 mb-2">
          {item.finish} · {item.size}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              onClick={() => onQtyChange(item.lineId, -1)}
              className="w-6 h-6 rounded-full flex items-center justify-center border border-line"
            >
              <Minus size={11} />
            </button>
            <span>{item.qty}</span>
            <button
              onClick={() => onQtyChange(item.lineId, 1)}
              className="w-6 h-6 rounded-full flex items-center justify-center border border-line"
            >
              <Plus size={11} />
            </button>
          </div>
          <p className="font-mono text-sm">{fmt(item.price * item.qty)}</p>
        </div>
      </div>
      <button onClick={() => onRemove(item.lineId)} className="opacity-40 hover:opacity-100 shrink-0">
        <Trash2 size={15} />
      </button>
    </div>
  );
}
