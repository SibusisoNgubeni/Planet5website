export const PRODUCTS = [
  {
    id: "f1", category: "furniture", name: "Meridian Dining Table",
    blurb: "Live-edge slab on a blackened-steel base. Seats six to ten.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/f1-${k}/900/700`),
    sizes: [
      { label: "180 cm L", w: 180, d: 100, h: 76 },
      { label: "210 cm L", w: 210, d: 105, h: 76 },
      { label: "240 cm L", w: 240, d: 110, h: 76 },
    ],
  },
  {
    id: "f2", category: "furniture", name: "Halcyon Lounge Chair",
    blurb: "Wide-shell lounge chair with hand-tied webbing and wool-blend upholstery.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/f2-${k}/900/700`),
    sizes: [
      { label: "Standard", w: 80, d: 86, h: 76 },
      { label: "Wide", w: 91, d: 86, h: 76 },
    ],
  },
  {
    id: "f3", category: "furniture", name: "Solstice Office Desk",
    blurb: "Home-office desk with cable trough and drawer bank.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/f3-${k}/900/700`),
    sizes: [
      { label: "150 cm W", w: 150, d: 76, h: 74 },
      { label: "180 cm W", w: 180, d: 80, h: 74 },
    ],
  },
  {
    id: "f4", category: "furniture", name: "Fitted Library Wall",
    blurb: "Floor-to-ceiling shelving with concealed hinges and a ladder rail.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/f4-${k}/900/700`),
    sizes: [
      { label: "2.4 m Wall", w: 240, d: 35, h: 275 },
      { label: "3.6 m Wall", w: 360, d: 35, h: 275 },
    ],
  },
  {
    id: "f5", category: "furniture", name: "Media Console Unit",
    blurb: "Ventilated low unit for AV gear with cable pass-throughs.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/f5-${k}/900/700`),
    sizes: [
      { label: "180 cm W", w: 180, d: 45, h: 56 },
      { label: "240 cm W", w: 240, d: 45, h: 56 },
    ],
  },
  {
    id: "k1", category: "cabinets", name: "Fitted Kitchen Suite",
    blurb: "Full-height and base cabinets with soft-close hardware and panel fronts.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/k1-${k}/900/700`),
    sizes: [
      { label: "Galley", w: 365, d: 60, h: 215 },
      { label: "L-Shape", w: 490, d: 60, h: 215 },
      { label: "U-Shape", w: 550, d: 60, h: 215 },
    ],
  },
  {
    id: "k2", category: "cabinets", name: "Island with Breakfast Counter",
    blurb: "Island unit with storage, overhang for stools and a stone-ready top.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/k2-${k}/900/700`),
    sizes: [
      { label: "180 cm", w: 180, d: 90, h: 91 },
      { label: "240 cm", w: 240, d: 100, h: 91 },
    ],
  },
  {
    id: "k3", category: "cabinets", name: "Pantry Cupboard Wall",
    blurb: "Tall pantry units with pull-out drawers and adjustable shelves.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/k3-${k}/900/700`),
    sizes: [
      { label: "120 cm", w: 120, d: 60, h: 230 },
      { label: "180 cm", w: 180, d: 60, h: 230 },
    ],
  },
  {
    id: "w1", category: "wardrobes", name: "Built-in Bedroom Wardrobe",
    blurb: "Floor-to-ceiling wardrobe with hanging rails, shelves and drawers.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/w1-${k}/900/700`),
    sizes: [
      { label: "2.4 m", w: 240, d: 60, h: 240 },
      { label: "3.6 m", w: 360, d: 60, h: 240 },
    ],
  },
  {
    id: "w2", category: "wardrobes", name: "Walk-in Closet System",
    blurb: "Fitted closet layout planned around your room and your clothes.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/w2-${k}/900/700`),
    sizes: [
      { label: "Small closet", w: 0, d: 0, h: 0 },
      { label: "Large closet", w: 0, d: 0, h: 0 },
    ],
  },
  {
    id: "w3", category: "wardrobes", name: "Sliding Door Wardrobe",
    blurb: "Space-saving sliding doors in mirror, melamine or woodgrain.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/w3-${k}/900/700`),
    sizes: [
      { label: "2.0 m", w: 200, d: 60, h: 240 },
      { label: "2.8 m", w: 280, d: 60, h: 240 },
    ],
  },
  {
    id: "t1", category: "tiling", name: "Floor Tiling",
    blurb: "Porcelain and ceramic floors laid level, with clean grout lines.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/t1-${k}/900/700`),
    sizes: [
      { label: "Single room", w: 0, d: 0, h: 0 },
      { label: "Open-plan living", w: 0, d: 0, h: 0 },
      { label: "Whole house", w: 0, d: 0, h: 0 },
    ],
  },
  {
    id: "t2", category: "tiling", name: "Bathroom & Shower Tiling",
    blurb: "Waterproofed walls and floors, niches and neat trims.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/t2-${k}/900/700`),
    sizes: [
      { label: "Guest bathroom", w: 0, d: 0, h: 0 },
      { label: "Main bathroom", w: 0, d: 0, h: 0 },
      { label: "En-suite", w: 0, d: 0, h: 0 },
    ],
  },
  {
    id: "t3", category: "tiling", name: "Patio & Outdoor Tiling",
    blurb: "Slip-resistant tiles for patios, braai areas and walkways.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/t3-${k}/900/700`),
    sizes: [
      { label: "Patio", w: 0, d: 0, h: 0 },
      { label: "Entertainment area", w: 0, d: 0, h: 0 },
      { label: "Driveway & paths", w: 0, d: 0, h: 0 },
    ],
  },
  {
    id: "r1", category: "renovations", name: "Kitchen Renovation",
    blurb: "Strip-out, plumbing, electrical, cabinets, tiling and finishing.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/r1-${k}/900/700`),
    sizes: [
      { label: "Refresh", w: 0, d: 0, h: 0 },
      { label: "Full refit", w: 0, d: 0, h: 0 },
    ],
  },
  {
    id: "r2", category: "renovations", name: "Bathroom Renovation",
    blurb: "New layout, fittings, tiling and waterproofing.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/r2-${k}/900/700`),
    sizes: [
      { label: "Refresh", w: 0, d: 0, h: 0 },
      { label: "Full refit", w: 0, d: 0, h: 0 },
    ],
  },
  {
    id: "r3", category: "renovations", name: "Full Home Renovation",
    blurb: "One team managing builders, trades and finishes room by room.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/r3-${k}/900/700`),
    sizes: [
      { label: "Single room", w: 0, d: 0, h: 0 },
      { label: "Several rooms", w: 0, d: 0, h: 0 },
      { label: "Whole house", w: 0, d: 0, h: 0 },
    ],
  },
  {
    id: "a1", category: "audio", name: "Monolith Reference Speakers",
    blurb: "Floor-standing three-way towers with hand-veneered enclosures.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/a1-${k}/900/700`),
    sizes: [
      { label: "107 cm H", w: 33, d: 43, h: 107 },
      { label: "122 cm H", w: 33, d: 43, h: 122 },
    ],
  },
  {
    id: "a2", category: "audio", name: "Aria Home Theatre System",
    blurb: "7.1.4 immersive system with in-wall options, calibrated in the room.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/a2-${k}/900/700`),
    sizes: [
      { label: "Media room", w: 0, d: 0, h: 0 },
      { label: "Dedicated theatre", w: 0, d: 0, h: 0 },
    ],
  },
  {
    id: "a3", category: "audio", name: "Acoustic Panel Wall Array",
    blurb: "Fabric-wrapped acoustic panels in a custom layout.",
    // Placeholder photos: replace with your own project photos.
    images: [1, 2, 3].map((k) => `https://picsum.photos/seed/a3-${k}/900/700`),
    sizes: [
      { label: "6 panels", w: 0, d: 0, h: 0 },
      { label: "12 panels", w: 0, d: 0, h: 0 },
    ],
  },
];
