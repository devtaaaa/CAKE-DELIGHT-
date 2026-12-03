import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Birthday Cakes — 100% Eggless Homemade Cakes",
  description:
    "Order handcrafted 100% eggless birthday cakes in Haridwar. Customize flavours, weights, candles, toppers and messages.",
};

export default function BirthdayCakesPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading Birthday Cakes...</div>}>
      <ShopCatalog
        lockedCategory="birthday-cakes"
        pageTitle="Birthday Cakes"
        pageSubtitle="Joyful, freshly prepared 100% eggless birthday cakes with custom themes, pastel rosettes, and rich chocolate ganache."
      />
    </Suspense>
  );
}
