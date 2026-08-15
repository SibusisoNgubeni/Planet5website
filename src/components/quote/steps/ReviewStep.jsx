import React from "react";
import { catInfo } from "../../../data/categories";

export default function ReviewStep({ data, files }) {
  return (
    <div className="space-y-5">
      <div className="rounded-sm p-5 bg-ink2 text-paper">
        <p className="font-mono text-[11px] uppercase opacity-60 mb-1">Category</p>
        <p className="font-body text-sm mb-4">{catInfo(data.category).label}</p>

        <p className="font-mono text-[11px] uppercase opacity-60 mb-1">Project notes</p>
        <p className="font-body text-sm mb-4">{data.layout || "—"}</p>

        <p className="font-mono text-[11px] uppercase opacity-60 mb-1">Dimensions</p>
        <p className="font-body text-sm mb-4">
          {data.width || data.depth || data.height
            ? `${data.width || "—"} × ${data.depth || "—"} × ${data.height || "—"} ${data.unit}`
            : "To be confirmed on site visit"}
        </p>

        <p className="font-mono text-[11px] uppercase opacity-60 mb-1">Contact</p>
        <p className="font-body text-sm mb-1">
          {data.name} · {data.email}
          {data.phone ? ` · ${data.phone}` : ""}
        </p>

        <p className="font-mono text-[11px] uppercase opacity-60 mb-1 mt-4">Files</p>
        <p className="font-body text-sm">{files.length > 0 ? files.join(", ") : "None attached"}</p>
      </div>
    </div>
  );
}
