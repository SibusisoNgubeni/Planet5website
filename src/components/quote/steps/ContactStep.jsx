import React from "react";
import { FileText, Mail, Phone, Upload, User } from "lucide-react";
import { emailRules, nameRules } from "../../../validation/quoteValidation";

export default function ContactStep({ register, errors, files, inputRef, openPicker, onFiles }) {
  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="font-mono text-[11px] uppercase opacity-60 mb-1 flex items-center gap-1">
            <User size={12} /> Name
          </label>
          <input
            {...register("name", nameRules)}
            className="w-full rounded-sm p-3 font-body text-sm outline-none bg-ink2 text-paper border border-line"
          />
          {errors.name && <p className="text-xs mt-1 text-[#B5462F]">{errors.name.message}</p>}
        </div>
        <div>
          <label className="font-mono text-[11px] uppercase opacity-60 mb-1 flex items-center gap-1">
            <Mail size={12} /> Email
          </label>
          <input
            {...register("email", emailRules)}
            className="w-full rounded-sm p-3 font-body text-sm outline-none bg-ink2 text-paper border border-line"
          />
          {errors.email && <p className="text-xs mt-1 text-[#B5462F]">{errors.email.message}</p>}
        </div>
      </div>

      <label className="font-mono text-[11px] uppercase opacity-60 mb-1 flex items-center gap-1">
        <Phone size={12} /> Phone (optional)
      </label>
      <input
        {...register("phone")}
        placeholder="e.g. 082 123 4567"
        className="w-full rounded-sm p-3 font-body text-sm outline-none mb-6 bg-ink2 text-paper border border-line"
      />

      <label className="font-body text-sm font-medium block mb-2">
        Reference files (floor plans, inspiration)
      </label>
      <button
        type="button"
        onClick={openPicker}
        className="w-full rounded-sm p-6 flex flex-col items-center gap-2 font-body text-sm border border-dashed border-line"
      >
        <Upload size={18} /> Click to attach files
      </button>
      <input ref={inputRef} type="file" multiple onChange={onFiles} className="hidden" />
      {files.length > 0 && (
        <ul className="mt-3 space-y-1">
          {files.map((f, i) => (
            <li key={i} className="font-mono text-xs flex items-center gap-2 opacity-70">
              <FileText size={12} /> {f}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
