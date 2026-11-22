import React from "react";
import { useNavigate } from "react-router-dom";
import { Search, ShoppingBag } from "lucide-react";
import { CATEGORIES } from "../../data/categories";
import { useCart } from "../../hooks/useCart";

export default function Nav({ search, setSearch }) {
  const navigate = useNavigate();
  const { count, setDrawerOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-paper text-ink border-b border-t-2 border-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center gap-6">

        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="font-display text-2xl tracking-wide shrink-0 text-ink"
        >
          <img
            src="/planet_5_logo.png"
            alt="Planet 5 logo"
            className="h-15 w-20"
          />
        </button>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 font-body text-sm ml-4 text-ink">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => navigate(`/catalog/${c.key}`)}
              className="hover:opacity-70 transition-opacity flex items-center gap-1.5"
            >
              <c.icon size={15} />
              {c.label}
            </button>
          ))}
        </nav>

        <div className="flex-1" />

        {/* Search */}
        <div className="hidden sm:flex items-center rounded-full px-4 py-2 gap-2 w-56 bg-black/[0.05] border border-lineDark">
          <Search size={15} className="text-ink" />

          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              navigate("/catalog");
            }}
            placeholder="Search our work…"
            className="bg-transparent outline-none text-sm font-body w-full text-ink placeholder:text-ink/60"
          />
        </div>

        {/* Quote */}
        <button
          onClick={() => navigate("/quote")}
          className="hidden sm:inline-flex font-body text-sm px-4 py-2 rounded-full transition-transform hover:-translate-y-0.5 bg-brass text-ink"
        >
          Free quote
        </button>

        {/* Cart */}
        <button
          onClick={() => setDrawerOpen(true)}
          className="relative p-2 rounded-full text-ink hover:opacity-70 transition-opacity"
          aria-label="Open cart"
        >
          <ShoppingBag size={20} />

          {count > 0 && (
            <span className="absolute -top-1 -right-1 text-[10px] font-mono w-4 h-4 flex items-center justify-center rounded-full bg-brass text-ink">
              {count}
            </span>
          )}
        </button>

      </div>
    </header>
  );
}