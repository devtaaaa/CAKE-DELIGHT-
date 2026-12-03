"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ArrowRight } from "lucide-react";
import { occasions } from "@/data/occasions";
import { flavours } from "@/data/flavours";
import { products } from "@/data/products";

export function CakeFinder() {
  const router = useRouter();
  const [occasion, setOccasion] = useState("");
  const [cakeType, setCakeType] = useState("");
  const [flavour, setFlavour] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [weight, setWeight] = useState("");
  const [tiers, setTiers] = useState("");

  const matchCount = useMemo(() => {
    return products.filter((p) => {
      if (occasion && !p.occasions.includes(occasion)) return false;
      if (cakeType && p.cakeType !== cakeType) return false;
      if (flavour && !p.availableFlavourIds.includes(flavour)) return false;
      if (weight && !p.availableWeights.includes(Number(weight) as 1 | 2 | 3 | 4 | 5))
        return false;
      if (tiers && !p.allowedTiers.includes(tiers as "Single Tier" | "Two Tier" | "Three Tier"))
        return false;
      if (priceRange === "under-800" && p.basePrice1Lb >= 800) return false;
      if (priceRange === "800-1000" && (p.basePrice1Lb < 800 || p.basePrice1Lb > 1000))
        return false;
      if (priceRange === "above-1000" && p.basePrice1Lb <= 1000) return false;
      return true;
    }).length;
  }, [occasion, cakeType, flavour, priceRange, weight, tiers]);

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (occasion) params.set("occasion", occasion);
    if (cakeType) params.set("type", cakeType);
    if (flavour) params.set("flavour", flavour);
    if (priceRange) params.set("price", priceRange);
    if (weight) params.set("weight", weight);
    if (tiers) params.set("tiers", tiers);
    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop");
  };

  return (
    <section className="py-12 sm:py-16 bg-white border-y border-[#3B2118]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-[#FFF8F0] via-[#FFF8F0] to-[#F5D9D5]/45 p-6 sm:p-10 border border-[#3B2118]/10 shadow-luxury">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B6843B]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Smart Cake Discovery
              </span>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
                Find the Perfect Cake for Your Occasion
              </h2>
            </div>
            <p className="text-sm text-[#3B2118]/75">
              <strong className="text-[#24140F]">{matchCount}</strong> eggless cakes match your
              preferences
            </p>
          </div>

          <form onSubmit={handleFind} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Occasion */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]/80">
                Occasion
              </span>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="rounded-xl border border-[#3B2118]/15 bg-white px-4 py-3 text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="">All Occasions</option>
                {occasions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.title}
                  </option>
                ))}
              </select>
            </label>

            {/* Cake Type */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]/80">
                Cake Type
              </span>
              <select
                value={cakeType}
                onChange={(e) => setCakeType(e.target.value)}
                className="rounded-xl border border-[#3B2118]/15 bg-white px-4 py-3 text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="">Any Cake Style</option>
                <option value="Classic">Classic</option>
                <option value="Designer">Designer</option>
                <option value="Multi-Tier">Multi-Tier</option>
                <option value="Photo Cake">Photo Cake</option>
                <option value="Theme Cake">Theme Cake</option>
                <option value="Indian Fusion">Indian Fusion</option>
                <option value="Bhog Special">Bhog Special</option>
              </select>
            </label>

            {/* Flavour */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]/80">
                Flavour
              </span>
              <select
                value={flavour}
                onChange={(e) => setFlavour(e.target.value)}
                className="rounded-xl border border-[#3B2118]/15 bg-white px-4 py-3 text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="">Any Flavour</option>
                {flavours
                  .filter((f) => f.available)
                  .map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.group})
                    </option>
                  ))}
              </select>
            </label>

            {/* Price Range */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]/80">
                Starting Price Range
              </span>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="rounded-xl border border-[#3B2118]/15 bg-white px-4 py-3 text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="">All Price Ranges</option>
                <option value="under-800">Under ₹800 (1 LB)</option>
                <option value="800-1000">₹800 – ₹1,000 (1 LB)</option>
                <option value="above-1000">₹1,000+ Luxury</option>
              </select>
            </label>

            {/* Weight */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]/80">
                Weight
              </span>
              <select
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="rounded-xl border border-[#3B2118]/15 bg-white px-4 py-3 text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="">Any Weight (1–5 LB)</option>
                <option value="1">1 LB</option>
                <option value="2">2 LB</option>
                <option value="3">3 LB</option>
                <option value="4">4 LB</option>
                <option value="5">5 LB</option>
              </select>
            </label>

            {/* Tiers */}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#3B2118]/80">
                Number of Tiers
              </span>
              <select
                value={tiers}
                onChange={(e) => setTiers(e.target.value)}
                className="rounded-xl border border-[#3B2118]/15 bg-white px-4 py-3 text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="">Any Tier Configuration</option>
                <option value="Single Tier">Single Tier</option>
                <option value="Two Tier">Two Tier</option>
                <option value="Three Tier">Three Tier</option>
              </select>
            </label>

            <div className="sm:col-span-2 lg:col-span-3 pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setOccasion("");
                  setCakeType("");
                  setFlavour("");
                  setPriceRange("");
                  setWeight("");
                  setTiers("");
                }}
                className="text-xs font-semibold text-[#3B2118]/70 hover:text-[#24140F] underline underline-offset-4"
              >
                Reset Filters
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#3B2118] px-8 py-3.5 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F] shadow-md transition-all cursor-pointer"
              >
                <Search className="h-4 w-4 text-[#D5A45B]" />
                Discover Matching Cakes ({matchCount})
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
