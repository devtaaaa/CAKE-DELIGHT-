export type WeightOption = 1 | 2 | 3 | 4 | 5;
export type TierOption = "Single Tier" | "Two Tier" | "Three Tier";

export interface AddonOption {
  id: string;
  label: string;
  /** Sample placeholder fee in INR — owner editable */
  price: number;
}

/**
 * Sample placeholder pricing config.
 * Bakery owner can adjust multipliers, tier fees, and add-ons in one place.
 */
export const pricingConfig = {
  currencySymbol: "₹",
  isPlaceholderNotice:
    "Displayed prices are sample bakery estimates. Final order total is confirmed on WhatsApp based on your custom design.",
  weightMultipliers: {
    1: 1.0,
    2: 1.9,
    3: 2.75,
    4: 3.6,
    5: 4.4,
  } as Record<WeightOption, number>,
  tierSurcharges: {
    "Single Tier": 0,
    "Two Tier": 450,
    "Three Tier": 950,
  } as Record<TierOption, number>,
  decorationStyleFees: [
    { id: "classic-rosettes", label: "Classic Buttercream Rosettes", price: 0 },
    { id: "smooth-minimalist", label: "Smooth Boutique Minimalist", price: 100 },
    { id: "ganache-drip", label: "Artisan Ganache / Caramel Drip", price: 150 },
    { id: "palette-floral", label: "Palette-Knife Buttercream Florals", price: 300 },
    { id: "gold-foil-luxury", label: "24K Edible Gold Leaf & Pearls", price: 350 },
    { id: "edible-photo", label: "Edible Photo Print Top", price: 250 },
  ],
  cakeColours: [
    { id: "warm-ivory", label: "Warm Ivory", hex: "#FAF1E4" },
    { id: "blush-pink", label: "Blush Pink", hex: "#F5D9D5" },
    { id: "chocolate-velvet", label: "Rich Chocolate", hex: "#4E2B1E" },
    { id: "sage-mint", label: "Pastel Sage", hex: "#C8D9C5" },
    { id: "lavender-mist", label: "Lavender Mist", hex: "#DDD2EB" },
    { id: "sky-pastel", label: "Sky Pastel", hex: "#CBE3F2" },
    { id: "crimson-rose", label: "Crimson Rose", hex: "#A82431" },
    { id: "saffron-gold", label: "Saffron Cream", hex: "#F3D38A" },
  ],
  cakeThemes: [
    "Signature Classic",
    "Floral Botanical",
    "Minimalist Luxury Gold",
    "Romantic Heart / Rose",
    "Kids Storybook / Rainbow",
    "Festive Traditional / Bhog",
    "Edible Photo Memory",
    "Custom Theme (Describe in Notes)",
  ],
  addons: {
    customTopper: { id: "customTopper", label: "Custom Acrylic / Gold Cake Topper", price: 149 },
    birthdayCandles: { id: "birthdayCandles", label: "Designer Gold Birthday Candles", price: 49 },
    cakeKnife: { id: "cakeKnife", label: "Keep-Sake Pastry Cake Knife", price: 39 },
    extraDecoration: {
      id: "extraDecoration",
      label: "Extra Macarons / Fresh Florals / Choco Garnish",
      price: 220,
    },
  },
};

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}
