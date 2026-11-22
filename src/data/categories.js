import { Armchair, UtensilsCrossed, DoorOpen, Grid3x3, Hammer, Speaker } from "lucide-react";

export const CATEGORIES = [
  { key: "furniture", label: "Custom Furniture", icon: Armchair, accent: "#AC7C4A",
    blurb: "Dining tables, desks, lounge chairs and built-ins made to your space.",
    seo: "Custom furniture made in Rustenburg: dining tables, desks, lounge chairs and built-in units, built to your measurements." },
  { key: "cabinets", label: "Kitchen Cabinets", icon: UtensilsCrossed, accent: "#4A2E1E",
    blurb: "Fitted kitchens, islands and pantries, measured and installed on site.",
    seo: "Fitted kitchen cabinets in Rustenburg and the North West. Measured, built and installed by our own team." },
  { key: "wardrobes", label: "Wardrobes", icon: DoorOpen, accent: "#6E5738",
    blurb: "Built-in wardrobes, sliding doors and walk-in closets.",
    seo: "Built-in wardrobes, sliding-door cupboards and walk-in closets in Rustenburg and the North West." },
  { key: "tiling", label: "Tiling", icon: Grid3x3, accent: "#4B5B50",
    blurb: "Floors, bathrooms, patios and outdoor areas, neatly laid.",
    seo: "Professional floor, bathroom and patio tiling in Rustenburg and the North West." },
  { key: "renovations", label: "Renovations", icon: Hammer, accent: "#B5462F",
    blurb: "Kitchen, bathroom and whole-home renovations from one team.",
    seo: "Home renovations in Rustenburg and the North West: kitchens, bathrooms and full-house upgrades." },
  { key: "audio", label: "Home Audio", icon: Speaker, accent: "#33322F",
    blurb: "Home theatre and listening systems, installed and calibrated.",
    seo: "Home theatre and hi-fi audio installation in Rustenburg and the North West." },
];

export const catInfo = (key) => CATEGORIES.find((c) => c.key === key);

const wood = [
  { name: "Aged Walnut", hex: "#4A2E1E" },
  { name: "Smoked Oak", hex: "#2E2A24" },
  { name: "Bleached Ash", hex: "#D8CDB8" },
  { name: "Ebonised Elm", hex: "#1B1814" },
];
const board = [
  { name: "Matte Graphite", hex: "#33322F" },
  { name: "Warm Linen Lacquer", hex: "#E4DCC8" },
  { name: "Oak Woodgrain", hex: "#8A6A45" },
  { name: "White Melamine", hex: "#F2F0EA" },
];

export const FINISHES = {
  furniture: wood,
  cabinets: board,
  wardrobes: board,
  tiling: [
    { name: "Porcelain Grey", hex: "#A9A7A1" },
    { name: "Natural Stone", hex: "#C9BCA3" },
    { name: "Terracotta", hex: "#B5654A" },
    { name: "Charcoal Slate", hex: "#3A3B3C" },
  ],
  renovations: [
    { name: "Fresh White", hex: "#F4F1EA" },
    { name: "Warm Neutral", hex: "#D8CDB8" },
    { name: "Deep Charcoal", hex: "#33322F" },
  ],
  audio: [
    { name: "Piano Black", hex: "#0E0E0E" },
    { name: "Brushed Titanium", hex: "#8C8C88" },
    { name: "Walnut Sleeve", hex: "#4A2E1E" },
  ],
};
