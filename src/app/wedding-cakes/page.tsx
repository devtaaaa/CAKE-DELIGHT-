import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Wedding Cakes — Multi-Tier Eggless Luxury Cakes",
  description:
    "Bespoke two-tier and three-tier 100% eggless wedding and engagement cakes freshly handcrafted in Haridwar by Cake Delight.",
};

export default function WeddingCakesPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading Wedding Cakes...</div>}>
      <ShopCatalog
        lockedCategory="wedding-cakes"
        pageTitle="Wedding & Engagement Cakes"
        pageSubtitle="Elegant multi-tier 100% eggless wedding centrepieces finished with fresh florals, pearl piping, and edible gold leaf."
      />
    </Suspense>
  );
}
