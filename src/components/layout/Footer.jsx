import React from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "../../data/categories";

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-paper text-ink border-t-2 border-ink px-6 md:px-10 py-14">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        <div>
          <img src="/planet_5_logo.png" alt="Logo" className="h-15 w-20" />
          <p className="font-body text-sm max-w-xs">
            Custom furniture, fitted cabinets, and home theater audio — built in the
            workshop, fitted on site.
          </p>
        </div>
        <div className="flex gap-16 font-body text-sm">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-wider mb-3 text-paper">Shop</p>
            {CATEGORIES.map((c) => (
              <button key={c.key} onClick={() => navigate(`/catalog/${c.key}`)} className="block hover:opacity-70">
                {c.label}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-wider mb-3 text-paper">Studio</p>
            <button onClick={() => navigate("/quote")} className="block hover:opacity-70">
              Request a Quote
            </button>
            <button onClick={() => navigate("/")} className="block hover:opacity-70">
              About
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
