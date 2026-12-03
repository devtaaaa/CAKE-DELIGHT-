import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop All 100% Eggless Cakes",
  description:
    "Browse all homemade 100% eggless cakes by occasion, flavour, tiers and weight. Freshly prepared in Haridwar by Cake Delight.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#3B2118]">
          Loading our freshly baked eggless collection...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
