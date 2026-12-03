import { formatINR, TierOption, WeightOption } from "@/data/pricing";
import { getWhatsAppBaseUrl } from "@/data/siteConfig";

export interface CartCustomization {
  flavourId: string;
  flavourName: string;
  weight: WeightOption;
  tier: TierOption;
  occasion: string;
  cakeMessage: string;
  cakeName: string;
  cakeColour: string;
  decorationStyleId: string;
  decorationStyleLabel: string;
  cakeTheme: string;
  photoReferenceName: string;
  customTopper: boolean;
  birthdayCandles: boolean;
  cakeKnife: boolean;
  extraDecoration: boolean;
  specialInstructions: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  slug: string;
  productName: string;
  image: string;
  quantity: number;
  unitPrice: number;
  customization: CartCustomization;
}

export interface DeliveryDetails {
  customerName: string;
  phone: string;
  address: string;
  deliveryDate: string;
  preferredTime: string;
  additionalNotes: string;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  delivery: DeliveryDetails
): string {
  const lines: string[] = [
    "Hello Cake Delight!",
    "",
    "I want to place an order.",
    "",
    "Order Details:",
  ];

  let grandTotal = 0;

  items.forEach((item, idx) => {
    const lineTotal = item.unitPrice * item.quantity;
    grandTotal += lineTotal;
    const c = item.customization;

    const addons: string[] = [];
    if (c.customTopper) addons.push("Custom Cake Topper");
    if (c.birthdayCandles) addons.push("Birthday Candles");
    if (c.cakeKnife) addons.push("Cake Knife");
    if (c.extraDecoration) addons.push("Extra Decoration");

    if (items.length > 1) {
      lines.push(`\nItem ${idx + 1}:`);
    }
    lines.push(`- Product: ${item.productName}`);
    lines.push(`- Flavour: ${c.flavourName}`);
    lines.push(`- Weight: ${c.weight} LB`);
    lines.push(`- Tiers: ${c.tier}`);
    lines.push(`- Occasion: ${c.occasion || "Celebration"}`);
    if (c.cakeMessage.trim()) lines.push(`- Cake Message: ${c.cakeMessage.trim()}`);
    if (c.cakeName.trim()) lines.push(`- Name on Cake: ${c.cakeName.trim()}`);
    lines.push(
      `- Customization: ${c.cakeTheme} | ${c.cakeColour} | ${c.decorationStyleLabel}`
    );
    if (addons.length > 0) lines.push(`- Add-ons: ${addons.join(", ")}`);
    if (c.photoReferenceName.trim())
      lines.push(`- Photo Reference: ${c.photoReferenceName.trim()} (will share image in chat)`);
    if (c.specialInstructions.trim())
      lines.push(`- Special Instructions: ${c.specialInstructions.trim()}`);
    lines.push(`- Quantity: ${item.quantity}`);
    lines.push(`- Price: ${formatINR(lineTotal)}`);
  });

  if (items.length > 1) {
    lines.push("");
    lines.push(`Total Estimated Amount: ${formatINR(grandTotal)}`);
  }

  lines.push("");
  lines.push("Customer Details:");
  lines.push(`- Name: ${delivery.customerName.trim() || "Not provided"}`);
  lines.push(`- Phone: ${delivery.phone.trim() || "Not provided"}`);
  lines.push(`- Delivery Address: ${delivery.address.trim() || "Not provided"}`);
  lines.push(`- Delivery Date: ${delivery.deliveryDate || "Not specified"}`);
  lines.push(`- Preferred Time: ${delivery.preferredTime || "Not specified"}`);
  if (delivery.additionalNotes.trim()) {
    lines.push(`- Additional Delivery Notes: ${delivery.additionalNotes.trim()}`);
  }

  lines.push("");
  lines.push("Please confirm the availability and final order amount.");

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  delivery: DeliveryDetails
): string {
  const base = getWhatsAppBaseUrl();
  const text = encodeURIComponent(buildWhatsAppOrderMessage(items, delivery));
  return `${base}?text=${text}`;
}

export function buildGeneralWhatsAppUrl(customGreeting?: string): string {
  const base = getWhatsAppBaseUrl();
  const message =
    customGreeting ??
    "Hello Cake Delight! I would love to enquire about ordering a 100% eggless homemade cake in Haridwar.";
  return `${base}?text=${encodeURIComponent(message)}`;
}
