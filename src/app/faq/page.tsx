import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Cake Delight's 100% eggless homemade cakes, Bhog preparation, Haridwar delivery, customization, and WhatsApp ordering.",
};

const faqs = [
  {
    q: "Are all cakes at Cake Delight 100% eggless?",
    a: "Yes. Every single sponge, cream, ganache, and decoration crafted in our homemade kitchen is strictly 100% eggless.",
  },
  {
    q: "Can I order a cake for Puja or Bhog offerings?",
    a: "Yes. We prepare dedicated homemade eggless cakes (such as Kesar Pista, Rasmalai, Malai Rabri, and Fresh Fruit) cleanly with vegetarian ingredients suitable for religious celebrations and Bhog offerings. Please mention 'Bhog / Puja Prep' in Special Instructions when customizing.",
  },
  {
    q: "How does ordering through WhatsApp work?",
    a: "Simply choose your cake, customize the weight, tiers, flavour, and message, add it to your cart, and enter your delivery details. Clicking 'Place Order on WhatsApp' opens a prefilled chat with our bakery. Your order is confirmed once we verify slot availability and confirm the final amount with you in chat.",
  },
  {
    q: "How far in advance should I place an order?",
    a: "For classic 1–2 LB cakes, we recommend ordering at least 12–24 hours in advance. For multi-tier wedding cakes, intricate designer themes, or edible photo cakes, please book 2–5 days ahead.",
  },
  {
    q: "Which areas of Haridwar do you serve?",
    a: "We serve Jwalapur, Ranipur More, BHEL Township, Shivalik Nagar, Kankhal, Har Ki Pauri & Central Haridwar, SIDCUL, and nearby areas.",
  },
  {
    q: "Can I share a reference picture for a custom theme or photo cake?",
    a: "Yes! You can select a reference image file inside our Product Customizer and then attach that photo directly inside the WhatsApp chat once your order message opens.",
  },
  {
    q: "Are all 35+ flavours available every day?",
    a: "Classic, popular gourmet, and core Indian special flavours are available regularly, while certain seasonal fruit flavours (like Fresh Strawberry or Mango Passion) depend on fresh fruit harvest availability. Each flavour card clearly shows its current status.",
  },
];

export default function FaqPage() {
  return (
    <div className="bg-[#FFF8F0] py-12 sm:py-16 min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
          Help &amp; Guidance
        </p>
        <h1 className="mt-1.5 font-serif text-4xl sm:text-5xl font-bold text-[#24140F]">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#3B2118]/80">
          Everything you need to know about our homemade eggless cakes and ordering in Haridwar.
        </p>

        <div className="mt-10 space-y-4">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-3xl bg-white p-6 border border-[#3B2118]/10 shadow-xs open:shadow-md transition-shadow"
            >
              <summary className="cursor-pointer list-none font-serif text-xl font-bold text-[#24140F] flex items-center justify-between gap-4">
                <span>{item.q}</span>
                <span className="text-[#D5A45B] text-2xl leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-[#3B2118]/80 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-[#24140F] p-8 text-[#FFF8F0] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold">Still have a question?</h2>
            <p className="text-xs sm:text-sm text-[#FFF8F0]/75 mt-1">
              We are happy to help plan your cake weight, flavour, and delivery slot.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-[#D5A45B] px-6 py-3 text-xs font-semibold text-[#24140F] whitespace-nowrap"
          >
            Contact Cake Delight
          </Link>
        </div>
      </div>
    </div>
  );
}
