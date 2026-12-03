import { flavours, getFlavourById } from "./flavours";
import { pricingConfig, TierOption, WeightOption } from "./pricing";

export type CakeType =
  | "Classic"
  | "Designer"
  | "Multi-Tier"
  | "Photo Cake"
  | "Theme Cake"
  | "Indian Fusion"
  | "Bhog Special";

export interface CakeProduct {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  cakeType: CakeType;
  categories: string[];
  occasions: string[];
  /** Starting sample placeholder price for 1 LB Single Tier in INR */
  basePrice1Lb: number;
  defaultFlavourId: string;
  /** List of flavour IDs customizable on this cake */
  availableFlavourIds: string[];
  availableWeights: WeightOption[];
  /** Configurable tier options based on cake type */
  allowedTiers: TierOption[];
  defaultTier: TierOption;
  image: string;
  galleryImages: string[];
  popularity: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  available: boolean;
  tags: string[];
}

const ALL_CLASSIC_IDS = flavours
  .filter((f) => f.group === "Classic" && f.available)
  .map((f) => f.id);
const ALL_PREMIUM_IDS = flavours
  .filter((f) => f.group === "Premium" && f.available)
  .map((f) => f.id);
const ALL_INDIAN_IDS = flavours
  .filter((f) => f.group === "Indian Special" && f.available)
  .map((f) => f.id);
const ALL_AVAILABLE_IDS = flavours.filter((f) => f.available).map((f) => f.id);

export const products: CakeProduct[] = [
  {
    id: "prod-choco-truffle",
    slug: "royal-chocolate-truffle-cake",
    name: "Royal Chocolate Truffle Cake",
    shortDescription: "Rich 100% eggless dark cocoa sponge glazed in silky chocolate ganache.",
    description:
      "Handcrafted in small batches with pure cocoa and velvety ganache, topped with artisanal chocolate curls and truffle spheres. Ideal for birthdays, office milestones, and chocolate lovers across Haridwar.",
    cakeType: "Classic",
    categories: ["chocolate-cakes", "birthday-cakes", "premium-cakes", "customized-cakes"],
    occasions: ["birthday", "office", "graduation", "congratulations", "anniversary"],
    basePrice1Lb: 699,
    defaultFlavourId: "chocolate-truffle",
    availableFlavourIds: [
      "chocolate-truffle",
      "chocolate-fudge",
      "hazelnut-chocolate",
      "chocolate-walnut",
      "chocolate-almond",
      "ferrero-rocher",
      "coffee-mocha",
      "black-forest",
      "oreo",
    ],
    availableWeights: [1, 2, 3, 4, 5],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/chocolate-truffle.webp",
    galleryImages: [
      "/images/cakes/chocolate-truffle.webp",
      "/images/cakes/biscoff-caramel.webp",
    ],
    popularity: 99,
    isFeatured: true,
    isNewArrival: false,
    available: true,
    tags: ["100% Eggless", "Bestseller", "Belgian Cocoa"],
  },
  {
    id: "prod-pastel-birthday-macaron",
    slug: "pastel-rosette-birthday-designer-cake",
    name: "Pastel Rosette Birthday Cake",
    shortDescription: "Blush & cream buttercream rosettes crowned with macarons and gold leaf.",
    description:
      "A joyful, photograph-ready eggless birthday centrepiece piped with velvety pastel rosettes, delicate gold sugar pearls, and handcrafted macarons. Customize colours, candles, and your birthday message.",
    cakeType: "Designer",
    categories: ["birthday-cakes", "designer-cakes", "customized-cakes"],
    occasions: ["birthday", "baby-shower", "congratulations", "kids"],
    basePrice1Lb: 899,
    defaultFlavourId: "vanilla",
    availableFlavourIds: ALL_AVAILABLE_IDS,
    availableWeights: [1, 2, 3, 4, 5],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/birthday-designer.webp",
    galleryImages: [
      "/images/cakes/birthday-designer.webp",
      "/images/cakes/designer-floral.webp",
    ],
    popularity: 96,
    isFeatured: true,
    isNewArrival: true,
    available: true,
    tags: ["100% Eggless", "Birthday Favourite", "Custom Colours"],
  },
  {
    id: "prod-crimson-anniversary-heart",
    slug: "crimson-rose-anniversary-heart-cake",
    name: "Crimson Rose Anniversary Cake",
    shortDescription: "Romantic cream pearl-piped heart cake adorned with crimson rose petals.",
    description:
      "Designed for milestone anniversaries and romantic surprises. Smooth ivory buttercream meets pearl swag piping, fresh crimson rose petals, and edible gold leaf touches.",
    cakeType: "Designer",
    categories: ["anniversary-cakes", "designer-cakes", "premium-cakes", "customized-cakes"],
    occasions: ["anniversary", "engagement", "congratulations"],
    basePrice1Lb: 949,
    defaultFlavourId: "red-velvet",
    availableFlavourIds: [
      "red-velvet",
      "strawberry",
      "white-chocolate",
      "fresh-strawberry",
      "chocolate-truffle",
      "blueberry",
      "vanilla",
    ],
    availableWeights: [1, 2, 3, 4],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/anniversary-heart.webp",
    galleryImages: [
      "/images/cakes/anniversary-heart.webp",
      "/images/cakes/red-velvet.webp",
    ],
    popularity: 94,
    isFeatured: true,
    isNewArrival: false,
    available: true,
    tags: ["100% Eggless", "Romantic Edition", "Heart Option"],
  },
  {
    id: "prod-ivory-wedding-tier",
    slug: "grand-ivory-blush-wedding-cake",
    name: "Grand Ivory & Blush Wedding Cake",
    shortDescription: "Multi-tier luxury wedding centrepiece with cascading garden roses & gold leaf.",
    description:
      "Our signature multi-tier wedding creation, freshly baked 100% eggless in Haridwar. Hand-finished in smooth ivory buttercream or fondant, dressed with cascading blush roses and edible 24K-style gold leaf.",
    cakeType: "Multi-Tier",
    categories: ["wedding-cakes", "designer-cakes", "premium-cakes", "customized-cakes"],
    occasions: ["wedding", "engagement", "anniversary"],
    basePrice1Lb: 1099,
    defaultFlavourId: "white-chocolate",
    availableFlavourIds: [
      "white-chocolate",
      "red-velvet",
      "chocolate-truffle",
      "lotus-biscoff",
      "blueberry",
      "rasmalai",
      "vanilla",
      "pineapple",
    ],
    availableWeights: [2, 3, 4, 5],
    allowedTiers: ["Two Tier", "Three Tier", "Single Tier"],
    defaultTier: "Three Tier",
    image: "/images/cakes/wedding-luxury.webp",
    galleryImages: [
      "/images/cakes/wedding-luxury.webp",
      "/images/cakes/designer-floral.webp",
      "/images/cakes/engagement-ivory.webp",
    ],
    popularity: 95,
    isFeatured: true,
    isNewArrival: false,
    available: true,
    tags: ["100% Eggless", "Multi-Tier", "Bespoke Floral"],
  },
  {
    id: "prod-lotus-biscoff-drip",
    slug: "lotus-biscoff-caramel-crunch-cake",
    name: "Lotus Biscoff Caramel Cake",
    shortDescription: "Spiced caramelized cookie butter cream, Biscoff drip & speculoos crunch.",
    description:
      "Layered with whipped Lotus Biscoff buttercream, warm spiced caramel drips, and crunchy biscuit crumble along the crown and base. A crowd-pleasing luxury cake for birthdays and office parties.",
    cakeType: "Classic",
    categories: ["premium-cakes", "birthday-cakes", "office-cakes", "customized-cakes"],
    occasions: ["birthday", "office", "congratulations", "graduation", "housewarming"],
    basePrice1Lb: 899,
    defaultFlavourId: "lotus-biscoff",
    availableFlavourIds: [
      "lotus-biscoff",
      "caramel-crunch",
      "butterscotch",
      "coffee-mocha",
      "hazelnut-chocolate",
    ],
    availableWeights: [1, 2, 3, 4, 5],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/biscoff-caramel.webp",
    galleryImages: [
      "/images/cakes/biscoff-caramel.webp",
      "/images/cakes/chocolate-truffle.webp",
    ],
    popularity: 97,
    isFeatured: true,
    isNewArrival: true,
    available: true,
    tags: ["100% Eggless", "Gourmet Hit", "Biscoff Spread"],
  },
  {
    id: "prod-royal-rasmalai",
    slug: "royal-rasmalai-pistachio-fusion-cake",
    name: "Royal Rasmalai Pistachio Cake",
    shortDescription: "Cardamom-kesar sponge soaked in saffron malai milk with pistachios & rose.",
    description:
      "Celebrated across Haridwar for festive gatherings, housewarmings, and family celebrations. Infused with pure saffron strands, roasted green pistachios, cardamom cream, and homemade rasmalai.",
    cakeType: "Indian Fusion",
    categories: ["festival-cakes", "premium-cakes", "bhog-cakes", "customized-cakes"],
    occasions: ["festival", "housewarming", "bhog", "birthday", "anniversary"],
    basePrice1Lb: 849,
    defaultFlavourId: "rasmalai",
    availableFlavourIds: ALL_INDIAN_IDS,
    availableWeights: [1, 2, 3, 4, 5],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/rasmalai-indian.webp",
    galleryImages: [
      "/images/cakes/rasmalai-indian.webp",
      "/images/cakes/bhog-traditional.webp",
    ],
    popularity: 98,
    isFeatured: true,
    isNewArrival: false,
    available: true,
    tags: ["100% Eggless", "Indian Special", "Saffron & Pista"],
  },
  {
    id: "prod-bhog-kesar-malai",
    slug: "pure-saffron-malai-bhog-cake",
    name: "Pure Kesar Malai Bhog Cake",
    shortDescription: "Homemade 100% eggless saffron-almond-pistachio cake crafted for sacred offerings.",
    description:
      "Prepared with utmost cleanliness and care using homemade cream, Kashmiri kesar, sliced almonds, and green pistachios. Thoughtfully created for Janmashtami, Ganesh Chaturthi, Griha Pravesh, and auspicious family pujas.",
    cakeType: "Bhog Special",
    categories: ["bhog-cakes", "festival-cakes", "customized-cakes"],
    occasions: ["bhog", "festival", "housewarming"],
    basePrice1Lb: 799,
    defaultFlavourId: "kesar-pista",
    availableFlavourIds: ["kesar-pista", "rabri", "rasmalai", "kulfi", "gulab-jamun", "coconut", "vanilla"],
    availableWeights: [1, 2, 3, 4],
    allowedTiers: ["Single Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/bhog-traditional.webp",
    galleryImages: [
      "/images/cakes/bhog-traditional.webp",
      "/images/cakes/rasmalai-indian.webp",
    ],
    popularity: 93,
    isFeatured: true,
    isNewArrival: false,
    available: true,
    tags: ["100% Eggless", "Prepared for Bhog", "Pure Homemade"],
  },
  {
    id: "prod-kids-rainbow-wonder",
    slug: "rainbow-clouds-kids-theme-cake",
    name: "Rainbow Clouds Kids Theme Cake",
    shortDescription: "Cheerful rainbow arch, smiling fondant stars and pastel cream clouds.",
    description:
      "Crafted 100% eggless with kid-friendly homemade ingredients, playful pastel clouds, and handmade fondant stars. Personalize the age topper, child's name, and favourite flavour.",
    cakeType: "Theme Cake",
    categories: ["kids-cakes", "theme-cakes", "birthday-cakes", "customized-cakes"],
    occasions: ["kids", "birthday", "baby-shower"],
    basePrice1Lb: 899,
    defaultFlavourId: "chocolate-truffle",
    availableFlavourIds: [
      "chocolate-truffle",
      "vanilla",
      "strawberry",
      "pineapple",
      "oreo",
      "kitkat",
      "butterscotch",
      "mango",
    ],
    availableWeights: [1, 2, 3, 4, 5],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/kids-theme.webp",
    galleryImages: [
      "/images/cakes/kids-theme.webp",
      "/images/cakes/birthday-designer.webp",
    ],
    popularity: 92,
    isFeatured: false,
    isNewArrival: true,
    available: true,
    tags: ["100% Eggless", "Kids Favourite", "Custom Age & Name"],
  },
  {
    id: "prod-palette-floral-designer",
    slug: "palette-floral-botanical-designer-cake",
    name: "Palette Floral Botanical Cake",
    shortDescription: "Hand-sculpted buttercream blossoms in blush, ivory and sage with gold accents.",
    description:
      "An heirloom-inspired designer cake finished with expressive palette-knife buttercream florals and delicate gold leaf. Ideal for engagements, bridal showers, and refined celebrations.",
    cakeType: "Multi-Tier",
    categories: ["designer-cakes", "wedding-cakes", "anniversary-cakes", "customized-cakes"],
    occasions: ["engagement", "wedding", "baby-shower", "anniversary", "birthday"],
    basePrice1Lb: 999,
    defaultFlavourId: "blueberry",
    availableFlavourIds: ALL_PREMIUM_IDS.concat(ALL_CLASSIC_IDS),
    availableWeights: [2, 3, 4, 5],
    allowedTiers: ["Two Tier", "Three Tier", "Single Tier"],
    defaultTier: "Two Tier",
    image: "/images/cakes/designer-floral.webp",
    galleryImages: [
      "/images/cakes/designer-floral.webp",
      "/images/cakes/wedding-luxury.webp",
    ],
    popularity: 91,
    isFeatured: true,
    isNewArrival: true,
    available: true,
    tags: ["100% Eggless", "Artisanal Florals", "Multi-Tier"],
  },
  {
    id: "prod-velvet-berry-classic",
    slug: "velvet-crimson-cream-cheese-cake",
    name: "Velvet Crimson & Berry Cake",
    shortDescription: "Moist red velvet layers paired with tangy cream cheese frosting & white chocolate.",
    description:
      "Rich crimson velvet sponge layered with authentic cream cheese frosting, white chocolate shards, and vibrant berries. Balanced, lightly sweet, and unforgettable.",
    cakeType: "Classic",
    categories: ["premium-cakes", "anniversary-cakes", "birthday-cakes"],
    occasions: ["anniversary", "birthday", "congratulations", "office"],
    basePrice1Lb: 799,
    defaultFlavourId: "red-velvet",
    availableFlavourIds: ["red-velvet", "fresh-strawberry", "strawberry", "blueberry", "white-chocolate"],
    availableWeights: [1, 2, 3, 4],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/red-velvet.webp",
    galleryImages: [
      "/images/cakes/red-velvet.webp",
      "/images/cakes/anniversary-heart.webp",
    ],
    popularity: 90,
    isFeatured: false,
    isNewArrival: false,
    available: true,
    tags: ["100% Eggless", "Cream Cheese Frosting"],
  },
  {
    id: "prod-engagement-pearl-tier",
    slug: "ivory-pearl-engagement-celebration-cake",
    name: "Ivory Pearl Engagement Cake",
    shortDescription: "Graceful tiered ivory cake finished with pastel roses & subtle gold leaf.",
    description:
      "Designed for engagement ceremonies and intimate receptions. Select two or three tiers, pick from classic or premium fillings, and match your outfit's pastel palette.",
    cakeType: "Multi-Tier",
    categories: ["wedding-cakes", "designer-cakes", "anniversary-cakes", "customized-cakes"],
    occasions: ["engagement", "wedding", "anniversary"],
    basePrice1Lb: 1049,
    defaultFlavourId: "white-chocolate",
    availableFlavourIds: ALL_AVAILABLE_IDS,
    availableWeights: [2, 3, 4, 5],
    allowedTiers: ["Two Tier", "Three Tier"],
    defaultTier: "Two Tier",
    image: "/images/cakes/engagement-ivory.webp",
    galleryImages: [
      "/images/cakes/engagement-ivory.webp",
      "/images/cakes/wedding-luxury.webp",
    ],
    popularity: 88,
    isFeatured: false,
    isNewArrival: true,
    available: true,
    tags: ["100% Eggless", "Engagement Special", "Tiered"],
  },
  {
    id: "prod-edible-photo-keepsake",
    slug: "custom-edible-photo-keepsake-cake",
    name: "Custom Edible Photo Cake",
    shortDescription: "Your cherished photograph printed in crisp food-safe edible ink on fresh cake.",
    description:
      "Turn a favourite family portrait, milestone snapshot, or company logo into a delicious 100% eggless celebration cake. Upload a photo reference during customization or share it directly on WhatsApp.",
    cakeType: "Photo Cake",
    categories: ["photo-cakes", "birthday-cakes", "customized-cakes", "anniversary-cakes"],
    occasions: ["birthday", "anniversary", "office", "graduation", "congratulations", "kids"],
    basePrice1Lb: 799,
    defaultFlavourId: "pineapple",
    availableFlavourIds: ALL_CLASSIC_IDS.concat(["red-velvet", "blueberry", "oreo", "lotus-biscoff"]),
    availableWeights: [1, 2, 3, 4, 5],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/birthday-designer.webp",
    galleryImages: [
      "/images/cakes/birthday-designer.webp",
      "/images/cakes/chocolate-truffle.webp",
    ],
    popularity: 89,
    isFeatured: false,
    isNewArrival: false,
    available: true,
    tags: ["100% Eggless", "Edible Photo Print", "Custom Text"],
  },
  {
    id: "prod-bespoke-custom-studio",
    slug: "bespoke-customized-dream-cake",
    name: "Bespoke Customized Dream Cake",
    shortDescription: "Design your own cake from scratch — weight, tiers, flavour, colour & theme.",
    description:
      "Have a specific Pinterest inspiration, family theme, or custom colour scheme in mind? Configure every detail here and attach your photo reference to collaborate directly with Cake Delight.",
    cakeType: "Theme Cake",
    categories: ["customized-cakes", "theme-cakes", "designer-cakes", "birthday-cakes"],
    occasions: [
      "birthday",
      "anniversary",
      "wedding",
      "engagement",
      "office",
      "baby-shower",
      "graduation",
      "housewarming",
      "kids",
      "festival",
      "bhog",
      "congratulations",
    ],
    basePrice1Lb: 899,
    defaultFlavourId: "chocolate-truffle",
    availableFlavourIds: ALL_AVAILABLE_IDS,
    availableWeights: [1, 2, 3, 4, 5],
    allowedTiers: ["Single Tier", "Two Tier", "Three Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/designer-floral.webp",
    galleryImages: [
      "/images/cakes/designer-floral.webp",
      "/images/cakes/birthday-designer.webp",
      "/images/cakes/kids-theme.webp",
    ],
    popularity: 95,
    isFeatured: true,
    isNewArrival: true,
    available: true,
    tags: ["100% Eggless", "Fully Custom", "Made to Order"],
  },
  {
    id: "prod-gulab-jamun-festive",
    slug: "gulab-jamun-cardamom-celebration-cake",
    name: "Gulab Jamun Celebration Cake",
    shortDescription: "Warm cardamom sponge with mawa cream, gulab jamuns & saffron garnish.",
    description:
      "East meets West in the most beloved festive dessert. Fluffy cardamom-infused eggless sponge soaked in rose-saffron syrup and crowned with mini gulab jamuns and pistachios.",
    cakeType: "Indian Fusion",
    categories: ["festival-cakes", "bhog-cakes", "premium-cakes"],
    occasions: ["festival", "housewarming", "bhog", "birthday"],
    basePrice1Lb: 829,
    defaultFlavourId: "gulab-jamun",
    availableFlavourIds: ALL_INDIAN_IDS,
    availableWeights: [1, 2, 3, 4],
    allowedTiers: ["Single Tier", "Two Tier"],
    defaultTier: "Single Tier",
    image: "/images/cakes/rasmalai-indian.webp",
    galleryImages: [
      "/images/cakes/rasmalai-indian.webp",
      "/images/cakes/bhog-traditional.webp",
    ],
    popularity: 87,
    isFeatured: false,
    isNewArrival: false,
    available: true,
    tags: ["100% Eggless", "Festive Hit", "Indian Fusion"],
  },
];

export interface PriceBreakdownInput {
  basePrice1Lb: number;
  weight: WeightOption;
  tier: TierOption;
  flavourId: string;
  decorationStyleId: string;
  customTopper: boolean;
  birthdayCandles: boolean;
  cakeKnife: boolean;
  extraDecoration: boolean;
}

export function calculateCakePrice(input: PriceBreakdownInput): {
  baseForWeight: number;
  flavourTotal: number;
  tierSurcharge: number;
  decorationFee: number;
  addonsTotal: number;
  unitTotal: number;
} {
  const multiplier = pricingConfig.weightMultipliers[input.weight] ?? input.weight;
  const baseForWeight = Math.round(input.basePrice1Lb * multiplier);

  const flavour = getFlavourById(input.flavourId);
  const flavourTotal = flavour ? Math.round(flavour.surchargePerLb * input.weight * 0.85) : 0;

  const tierSurcharge = pricingConfig.tierSurcharges[input.tier] ?? 0;

  const deco = pricingConfig.decorationStyleFees.find((d) => d.id === input.decorationStyleId);
  const decorationFee = deco ? deco.price : 0;

  let addonsTotal = 0;
  if (input.customTopper) addonsTotal += pricingConfig.addons.customTopper.price;
  if (input.birthdayCandles) addonsTotal += pricingConfig.addons.birthdayCandles.price;
  if (input.cakeKnife) addonsTotal += pricingConfig.addons.cakeKnife.price;
  if (input.extraDecoration) addonsTotal += pricingConfig.addons.extraDecoration.price;

  const unitTotal = baseForWeight + flavourTotal + tierSurcharge + decorationFee + addonsTotal;

  return {
    baseForWeight,
    flavourTotal,
    tierSurcharge,
    decorationFee,
    addonsTotal,
    unitTotal,
  };
}

export function getProductBySlug(slug: string): CakeProduct | undefined {
  return products.find((p) => p.slug === slug);
}
