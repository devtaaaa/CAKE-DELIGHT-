export interface OccasionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  shopQuery: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  href: string;
}

export const occasions: OccasionItem[] = [
  {
    id: "birthday",
    title: "Birthday Celebration",
    description: "Joyful custom-crafted eggless cakes designed to make every birthday unforgettable.",
    image: "/images/cakes/birthday-designer.webp",
    shopQuery: "/shop?occasion=birthday",
  },
  {
    id: "anniversary",
    title: "Anniversary",
    description: "Romantic florals, rich red velvet and elegant heart-shaped tiers for your milestone.",
    image: "/images/cakes/anniversary-heart.webp",
    shopQuery: "/shop?occasion=anniversary",
  },
  {
    id: "wedding",
    title: "Wedding",
    description: "Grand multi-tier bespoke eggless wedding centrepieces crafted with artisanal finesse.",
    image: "/images/cakes/wedding-luxury.webp",
    shopQuery: "/shop?occasion=wedding",
  },
  {
    id: "engagement",
    title: "Engagement",
    description: "Delicate pearl piping, blush roses and subtle gold accents for your ring ceremony.",
    image: "/images/cakes/engagement-ivory.webp",
    shopQuery: "/shop?occasion=engagement",
  },
  {
    id: "office",
    title: "Office Celebration",
    description: "Refined signature truffle, Biscoff and coffee mocha cakes for team milestones.",
    image: "/images/cakes/biscoff-caramel.webp",
    shopQuery: "/shop?occasion=office",
  },
  {
    id: "baby-shower",
    title: "Baby Shower",
    description: "Dreamy pastel buttercream creations welcoming your newest family blessing.",
    image: "/images/cakes/designer-floral.webp",
    shopQuery: "/shop?occasion=baby-shower",
  },
  {
    id: "graduation",
    title: "Graduation",
    description: "Celebrate academic milestones with custom toppers and decadent gourmet flavours.",
    image: "/images/cakes/chocolate-truffle.webp",
    shopQuery: "/shop?occasion=graduation",
  },
  {
    id: "housewarming",
    title: "Housewarming",
    description: "Warm homemade Indian fusion and classic cakes for Griha Pravesh gatherings.",
    image: "/images/cakes/rasmalai-indian.webp",
    shopQuery: "/shop?occasion=housewarming",
  },
  {
    id: "kids",
    title: "Kids' Celebration",
    description: "Playful rainbow, cartoon and storybook themes made 100% eggless with pure ingredients.",
    image: "/images/cakes/kids-theme.webp",
    shopQuery: "/shop?occasion=kids",
  },
  {
    id: "festival",
    title: "Festival Celebration",
    description: "Rasmalai, Kesar Pista and Gulab Jamun cakes crafted for Diwali, Holi and family feasts.",
    image: "/images/cakes/rasmalai-indian.webp",
    shopQuery: "/shop?occasion=festival",
  },
  {
    id: "bhog",
    title: "Religious Celebration / Bhog",
    description: "Pure homemade eggless malai, kesar and fruit cakes prepared respectfully for sacred offerings.",
    image: "/images/cakes/bhog-traditional.webp",
    shopQuery: "/shop?occasion=bhog",
  },
  {
    id: "congratulations",
    title: "Congratulations",
    description: "Celebrate promotions, achievements and joyful surprises with gourmet sweetness.",
    image: "/images/cakes/red-velvet.webp",
    shopQuery: "/shop?occasion=congratulations",
  },
];

export const cakeCategories: CategoryItem[] = [
  {
    id: "birthday-cakes",
    name: "Birthday Cakes",
    subtitle: "Festive & joyful designs",
    image: "/images/cakes/birthday-designer.webp",
    href: "/birthday-cakes",
  },
  {
    id: "anniversary-cakes",
    name: "Anniversary Cakes",
    subtitle: "Romantic floral & heart tiers",
    image: "/images/cakes/anniversary-heart.webp",
    href: "/anniversary-cakes",
  },
  {
    id: "wedding-cakes",
    name: "Wedding Cakes",
    subtitle: "Multi-tier grand showstoppers",
    image: "/images/cakes/wedding-luxury.webp",
    href: "/wedding-cakes",
  },
  {
    id: "designer-cakes",
    name: "Designer Cakes",
    subtitle: "Palette florals & gold leaf",
    image: "/images/cakes/designer-floral.webp",
    href: "/designer-cakes",
  },
  {
    id: "photo-cakes",
    name: "Photo Cakes",
    subtitle: "Edible memory keepsakes",
    image: "/images/cakes/engagement-ivory.webp",
    href: "/shop?category=photo-cakes",
  },
  {
    id: "chocolate-cakes",
    name: "Chocolate Cakes",
    subtitle: "Silky truffle & Belgian cocoa",
    image: "/images/cakes/chocolate-truffle.webp",
    href: "/shop?category=chocolate-cakes",
  },
  {
    id: "kids-cakes",
    name: "Kids' Cakes",
    subtitle: "Storybook & colourful fun",
    image: "/images/cakes/kids-theme.webp",
    href: "/shop?category=kids-cakes",
  },
  {
    id: "theme-cakes",
    name: "Theme Cakes",
    subtitle: "Tailored to your story",
    image: "/images/cakes/kids-theme.webp",
    href: "/shop?category=theme-cakes",
  },
  {
    id: "premium-cakes",
    name: "Premium Cakes",
    subtitle: "Biscoff, Ferrero & Red Velvet",
    image: "/images/cakes/biscoff-caramel.webp",
    href: "/shop?category=premium-cakes",
  },
  {
    id: "festival-cakes",
    name: "Festival Cakes",
    subtitle: "Rasmalai, Kesar & Gulab Jamun",
    image: "/images/cakes/rasmalai-indian.webp",
    href: "/shop?category=festival-cakes",
  },
  {
    id: "bhog-cakes",
    name: "Religious / Bhog Cakes",
    subtitle: "Pure eggless festive offerings",
    image: "/images/cakes/bhog-traditional.webp",
    href: "/shop?category=bhog-cakes",
  },
  {
    id: "customized-cakes",
    name: "Customized Cakes",
    subtitle: "Crafted to your exact vision",
    image: "/images/cakes/red-velvet.webp",
    href: "/custom-cakes",
  },
];
