import React from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "../../data/categories";
import { AREAS } from "../../data/seo";

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-paper text-ink border-t-2 border-ink">
      <div className="sa-stripe" aria-hidden="true" />
      <div className="px-6 md:px-10 py-14">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">
          <div className="max-w-xs">
            <img src="/planet_5_logo.png" alt="Planet 5 logo" className="h-15 w-20 mb-3" />
            <p className="font-body text-sm mb-3">
              Custom furniture, kitchen cabinets, wardrobes, tiling and renovations, built and fitted in
              Rustenburg and across the North West.
            </p>
            <p className="font-body text-sm opacity-70">Proudly South African.</p>
          </div>
          <div className="flex flex-wrap gap-12 font-body text-sm">
            <div className="space-y-2">
              <p className="font-medium mb-3">Services</p>
              {CATEGORIES.map((c) => (
                <button key={c.key} onClick={() => navigate(`/catalog/${c.key}`)} className="block hover:opacity-70">{c.label}</button>
              ))}
            </div>
            <div className="space-y-2">
              <p className="font-medium mb-3">Areas we serve</p>
              {AREAS.slice(0, 6).map((a) => <p key={a} className="opacity-80">{a}</p>)}
            </div>
            <div className="space-y-2">
              <p className="font-medium mb-3">Studio</p>
              <button onClick={() => navigate("/quote")} className="block hover:opacity-70">Request a quote</button>
              <button onClick={() => navigate("/")} className="block hover:opacity-70">Home</button>
            </div>
          </div>
        </div>
        <p className="max-w-7xl mx-auto font-body text-xs opacity-60 mt-10">
          © {new Date().getFullYear()} Planet 5, Rustenburg, North West, South Africa.
        </p>
      </div>
    </footer>
  );
}
