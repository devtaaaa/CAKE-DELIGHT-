"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Sparkles, Layers } from "lucide-react";
import { CakeProduct } from "@/data/products";
import { getFlavourById } from "@/data/flavours";
import { formatINR } from "@/data/pricing";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: CakeProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const defaultFlavour = getFlavourById(product.defaultFlavourId);
  const minWeight = Math.min(...product.availableWeights);
  const maxWeight = Math.max(...product.availableWeights);

  const handleQuickAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      productName: product.name,
      image: product.image,
      quantity: 1,
      unitPrice: product.basePrice1Lb,
      customization: {
        flavourId: product.defaultFlavourId,
        flavourName: defaultFlavour?.name ?? "Signature Flavour",
        weight: (product.availableWeights[0] ?? 1) as 1 | 2 | 3 | 4 | 5,
        tier: product.defaultTier,
        occasion: product.occasions[0] ?? "Birthday",
        cakeMessage: "",
        cakeName: "",
        cakeColour: "Warm Ivory",
        decorationStyleId: "classic-rosettes",
        decorationStyleLabel: "Classic Buttercream Rosettes",
        cakeTheme: "Signature Classic",
        photoReferenceName: "",
        customTopper: false,
        birthdayCandles: false,
        cakeKnife: false,
        extraDecoration: false,
        specialInstructions: "",
      },
    });
  };

  return (
    <article className="cake-card group flex flex-col overflow-hidden rounded-3xl bg-white border border-[#3B2118]/10 shadow-sm hover:shadow-luxury transition-all duration-300">
      {/* Media */}
      <div className="relative overflow-hidden bg-[#FFF8F0]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8F0]/95 backdrop-blur-xs px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#24140F] shadow-xs">
            <Sparkles className="h-2.5 w-2.5 text-[#D5A45B]" />
            100% Eggless
          </span>
          {product.isNewArrival && (
            <span className="rounded-full bg-[#3B2118] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FFF8F0]">
              New
            </span>
          )}
        </div>
        {!product.available && (
          <div className="absolute inset-0 bg-[#24140F]/55 flex items-center justify-center">
            <span className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#24140F]">
              Currently Unavailable
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wider text-[#B6843B]">
          <span>{defaultFlavour?.name ?? product.cakeType}</span>
          <span className="inline-flex items-center gap-1 text-[#3B2118]/70">
            <Layers className="h-3 w-3" />
            {minWeight}–{maxWeight} LB
          </span>
        </div>

        <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#24140F] leading-snug group-hover:text-[#B6843B] transition-colors">
          <Link href={`/product/${product.slug}`} className="card-link focus:outline-none">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 text-xs text-[#3B2118]/75 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Footer */}
        <footer className="mt-auto pt-4 flex items-end justify-between gap-3 border-t border-[#3B2118]/8">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#3B2118]/60">
              Starting at
            </span>
            <span className="font-serif text-xl font-bold text-[#24140F]">
              {formatINR(product.basePrice1Lb)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="rounded-full border border-[#3B2118]/20 px-3.5 py-2 text-xs font-semibold text-[#3B2118] hover:border-[#3B2118] hover:bg-[#FFF8F0] transition-colors"
            >
              View Details
            </Link>
            <button
              type="button"
              disabled={!product.available}
              onClick={handleQuickAdd}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#3B2118] px-3.5 py-2 text-xs font-semibold text-[#FFF8F0] hover:bg-[#24140F] disabled:opacity-45 transition-colors cursor-pointer"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#D5A45B]" />
              Add
            </button>
          </div>
        </footer>
      </div>
    </article>
  );
}
