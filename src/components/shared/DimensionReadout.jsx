import React from "react";

export default function DimensionReadout({ width, depth, height, unit = " cm" }) {
  return (
    <div className="tick-rule py-3 px-1 flex justify-between font-mono text-[11px] opacity-70">
      <span>W {Number(width).toFixed(0)}{unit}</span>
      <span>D {Number(depth).toFixed(0)}{unit}</span>
      <span>H {Number(height).toFixed(0)}{unit}</span>
    </div>
  );
}
