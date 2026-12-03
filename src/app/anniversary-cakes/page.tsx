import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Anniversary Cakes — 100% Eggless Romantic Cakes",
  description:
    "Celebrate your milestone with homemade 100% eggless anniversary cakes in Haridwar — heart cakes, floral tiers, Red Velvet & more.",
};

export default function AnniversaryCakesPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading Anniversary Cakes...</div>}>
      <ShopCatalog
        lockedCategory="anniversary-cakes"
        pageTitle="Anniversary Cakes"
        pageSubtitle="Romantic crimson roses, pearl piping, and velvety homemade flavours made 100% eggless for your milestone."
      />
    </Suspense>
  );
}
