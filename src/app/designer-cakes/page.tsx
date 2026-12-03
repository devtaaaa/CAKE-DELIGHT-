import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Designer Cakes — Artisan Eggless Creations",
  description:
    "Palette-knife florals, gold-accented tiers, and modern bespoke eggless designer cakes crafted homemade in Haridwar.",
};

export default function DesignerCakesPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading Designer Cakes...</div>}>
      <ShopCatalog
        lockedCategory="designer-cakes"
        pageTitle="Designer Cakes"
        pageSubtitle="Artisan palette-knife florals, smooth boutique textures, and bespoke gold-leaf finishes baked 100% eggless."
      />
    </Suspense>
  );
}
