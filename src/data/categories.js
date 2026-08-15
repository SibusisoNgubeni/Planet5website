import { Armchair, DoorClosed, Speaker } from "lucide-react";

export const CATEGORIES = [
  { key: "furniture", label: "Furniture", icon: Armchair, accent: "#AC7C4A" },
  { key: "cabinets", label: "Fitted Cabinets", icon: DoorClosed, accent: "#4A2E1E" },
  { key: "audio", label: "Home Audio", icon: Speaker, accent: "#4B5B50" },
];

export const catInfo = (key) => CATEGORIES.find((c) => c.key === key);

export const FINISHES = {
  furniture: [
    { name: "Aged Walnut", hex: "#4A2E1E" },
    { name: "Smoked Oak", hex: "#2E2A24" },
    { name: "Bleached Ash", hex: "#D8CDB8" },
    { name: "Ebonized Elm", hex: "#1B1814" },
  ],
  cabinets: [
    { name: "Matte Graphite", hex: "#33322F" },
    { name: "Warm Linen Lacquer", hex: "#E4DCC8" },
    { name: "Rift Oak Veneer", hex: "#8A6A45" },
    { name: "Bronze Anodized", hex: "#6E5738" },
  ],
  audio: [
    { name: "Piano Black", hex: "#0E0E0E" },
    { name: "Brushed Titanium", hex: "#8C8C88" },
    { name: "Walnut Sleeve", hex: "#4A2E1E" },
  ],
};
