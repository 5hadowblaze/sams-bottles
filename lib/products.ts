export type ProductSize = "500" | "750";

export type ProductColor = {
  id: string;
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  name: string;
  tagline: string;
  priceCents: Record<ProductSize, number>;
  sizes: ProductSize[];
  colors: ProductColor[];
  specs: {
    coldHours: number;
    hotHours: number;
    tempRange: string;
    dropMeters: number;
    walls: number;
    material: string;
  };
};

export const summitFlask: Product = {
  id: "summit-flask",
  name: "Sam's Summit Flask",
  tagline: "Keeps the cold. Commands the climb.",
  priceCents: { "500": 4800, "750": 5800 },
  sizes: ["500", "750"],
  colors: [
    { id: "glacier", name: "Glacier White", hex: "#F4F8FB" },
    { id: "mineral", name: "Mineral Blue", hex: "#7BA3B8" },
    { id: "midnight", name: "Midnight Steel", hex: "#1A3A4A" },
  ],
  specs: {
    coldHours: 36,
    hotHours: 18,
    tempRange: "-20°C to 100°C",
    dropMeters: 2,
    walls: 3,
    material: "Surgical stainless steel",
  },
};

export const products = [summitFlask] as const;
