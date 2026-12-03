import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for ordering homemade eggless cakes from Cake Delight, Haridwar.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#FFF8F0] py-12 sm:py-16 min-h-screen">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <h1 className="font-serif text-4xl font-bold text-[#24140F]">Terms &amp; Conditions</h1>
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#3B2118]/10 space-y-4 text-sm text-[#3B2118]/85 leading-relaxed">
          <h2 className="font-serif text-xl font-bold text-[#24140F]">
            1. Order Confirmation Policy
          </h2>
          <p>
            Submitting an order message via WhatsApp constitutes an order request, not an
            automatic confirmation. Orders are confirmed only after Cake Delight verifies baking
            capacity, flavour/ingredient availability, delivery slot, and final pricing directly in
            WhatsApp chat.
          </p>
          <h2 className="font-serif text-xl font-bold text-[#24140F] pt-2">
            2. Pricing Estimates
          </h2>
          <p>
            Prices displayed on the website reflect sample bakery estimates based on weight, tiers,
            flavour, and selected add-ons. Intricate custom designs, fresh exotic flowers, or
            bespoke toppers may adjust the final quote confirmed before preparation begins.
          </p>
          <h2 className="font-serif text-xl font-bold text-[#24140F] pt-2">
            3. Handcrafted Nature &amp; Allergens
          </h2>
          <p>
            Every cake is 100% eggless and handcrafted in a homemade kitchen. Slight artistic
            variations in buttercream shades and piping make each creation unique. Our kitchen
            handles dairy, wheat gluten, tree nuts, and cocoa; please inform us in advance of any
            food allergies.
          </p>
          <h2 className="font-serif text-xl font-bold text-[#24140F] pt-2">
            4. Changes &amp; Cancellations
          </h2>
          <p>
            Because cakes are baked fresh to order, please contact us on WhatsApp as early as
            possible (at least 24 hours prior to your scheduled delivery slot) for any changes or
            rescheduling requests.
          </p>
        </div>
      </div>
    </div>
  );
}
