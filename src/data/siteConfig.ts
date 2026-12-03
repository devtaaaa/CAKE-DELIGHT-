export const siteConfig = {
  brandName: "CAKE DELIGHT",
  tagline: "Homemade Happiness, One Slice at a Time.",
  promise: "Every Cake Tells a Story. Every Bite Creates a Memory.",
  location: "Haridwar, Uttarakhand, India",
  serviceAreas: [
    "Jwalapur",
    "Ranipur More",
    "BHEL Township",
    "Shivalik Nagar",
    "Kankhal",
    "Har Ki Pauri & Central Haridwar",
    "SIDCUL & Bahadrabad",
  ],
  whatsappNumberPlaceholder: "[INSERT BUSINESS WHATSAPP NUMBER WITH COUNTRY CODE]",
  /**
   * Owner Config: Replace the value below with your 10-digit WhatsApp number
   * prefixed by country code (e.g. "919876543210") when going live.
   */
  whatsappNumberRaw: "[INSERT BUSINESS WHATSAPP NUMBER WITH COUNTRY CODE]",
  instagramUrl: "https://instagram.com/cakedelight.haridwar",
  instagramHandle: "@cakedelight.haridwar",
  email: "orders@cakedelightharidwar.com",
  hours: "Daily: 9:00 AM – 9:30 PM IST",
  deliveryTimeSlots: [
    "Morning (10:00 AM – 1:00 PM)",
    "Afternoon (1:00 PM – 4:00 PM)",
    "Evening (4:00 PM – 7:00 PM)",
    "Celebration Night (7:00 PM – 10:00 PM)",
  ],
  trustIndicators: [
    "100% Eggless",
    "Homemade Freshness",
    "Made for Every Celebration",
  ],
} as const;

export function getWhatsAppBaseUrl(): string {
  const digits = siteConfig.whatsappNumberRaw.replace(/[^0-9]/g, "");
  // If placeholder hasn't been replaced with real digits, use wa.me/?text= so WhatsApp opens cleanly without a broken phone error
  if (digits.length >= 10) {
    return `https://wa.me/${digits}`;
  }
  return "https://wa.me/";
}

export function isWhatsAppConfigured(): boolean {
  return siteConfig.whatsappNumberRaw.replace(/[^0-9]/g, "").length >= 10;
}
