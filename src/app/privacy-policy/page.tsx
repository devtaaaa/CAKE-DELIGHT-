import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Cake Delight, Haridwar.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FFF8F0] py-12 sm:py-16 min-h-screen">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <h1 className="font-serif text-4xl font-bold text-[#24140F]">Privacy Policy</h1>
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#3B2118]/10 space-y-4 text-sm text-[#3B2118]/85 leading-relaxed">
          <p>
            Cake Delight respects your privacy. This website is designed to help you customize
            100% eggless homemade cakes and submit your order request directly via WhatsApp.
          </p>
          <h2 className="font-serif text-xl font-bold text-[#24140F] pt-2">
            1. Information You Provide
          </h2>
          <p>
            When you enter your name, contact number, Haridwar delivery address, preferred delivery
            date, and cake customization notes, those details are stored locally in your browser
            (`localStorage`) so your shopping cart persists across page refreshes.
          </p>
          <h2 className="font-serif text-xl font-bold text-[#24140F] pt-2">
            2. WhatsApp Order Submission
          </h2>
          <p>
            When you click &ldquo;Place Order on WhatsApp&rdquo;, your browser opens WhatsApp with a
            prefilled message containing your order summary. Cake Delight uses this information
            solely to confirm cake availability, prepare your custom order, and coordinate delivery
            or pickup in Haridwar.
          </p>
          <h2 className="font-serif text-xl font-bold text-[#24140F] pt-2">
            3. Reference Photographs
          </h2>
          <p>
            Any photo selected in the customizer preview remains on your device and is only shared
            with Cake Delight if you attach it directly inside your WhatsApp conversation.
          </p>
        </div>
      </div>
    </div>
  );
}
