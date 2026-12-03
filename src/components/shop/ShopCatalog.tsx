"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "@/data/products";
import { flavours } from "@/data/flavours";
import { cakeCategories, occasions } from "@/data/occasions";
import { ProductCard } from "@/components/shop/ProductCard";

interface ShopCatalogProps {
  lockedCategory?: string;
  pageTitle?: string;
  pageSubtitle?: string;
}

const QUICK_TABS = [
  { id: "all", label: "All Cakes" },
  { id: "birthday-cakes", label: "Birthday Cakes" },
  { id: "anniversary-cakes", label: "Anniversary Cakes" },
  { id: "designer-cakes", label: "Designer Cakes" },
  { id: "wedding-cakes", label: "Wedding Cakes" },
  { id: "premium-cakes", label: "Premium Cakes" },
  { id: "customized-cakes", label: "Customized Cakes" },
  { id: "eggless", label: "Eggless Cakes" },
];

export function ShopCatalog({
  lockedCategory,
  pageTitle = "Shop 100% Eggless Homemade Cakes",
  pageSubtitle = "Freshly baked to order in Haridwar. Filter by occasion, flavour, tiers, or price.",
}: ShopCatalogProps) {
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState(
    lockedCategory ?? searchParams.get("category") ?? "all"
  );
  const [occasion, setOccasion] = useState(searchParams.get("occasion") ?? "");
  const [flavour, setFlavour] = useState(searchParams.get("flavour") ?? "");
  const [cakeType, setCakeType] = useState(searchParams.get("type") ?? "");
  const [priceRange, setPriceRange] = useState(searchParams.get("price") ?? "");
  const [weight, setWeight] = useState(searchParams.get("weight") ?? "");
  const [tiers, setTiers] = useState(searchParams.get("tiers") ?? "");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") ?? "featured");

  useEffect(() => {
    if (lockedCategory) return;
    setSearch(searchParams.get("search") ?? "");
    setCategory(searchParams.get("category") ?? "all");
    setOccasion(searchParams.get("occasion") ?? "");
    setFlavour(searchParams.get("flavour") ?? "");
    setCakeType(searchParams.get("type") ?? "");
    setPriceRange(searchParams.get("price") ?? "");
    setWeight(searchParams.get("weight") ?? "");
    setTiers(searchParams.get("tiers") ?? "");
  }, [searchParams, lockedCategory]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = products.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.shortDescription} ${p.cakeType} ${p.tags.join(" ")} ${p.occasions.join(" ")} ${p.availableFlavourIds.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (category && category !== "all" && category !== "eggless") {
        if (!p.categories.includes(category)) return false;
      }

      if (occasion && !p.occasions.includes(occasion)) return false;
      if (flavour && !p.availableFlavourIds.includes(flavour)) return false;
      if (cakeType && p.cakeType !== cakeType) return false;

      if (weight && !p.availableWeights.includes(Number(weight) as 1 | 2 | 3 | 4 | 5)) {
        return false;
      }

      if (tiers && !p.allowedTiers.includes(tiers as "Single Tier" | "Two Tier" | "Three Tier")) {
        return false;
      }

      if (priceRange === "under-800" && p.basePrice1Lb >= 800) return false;
      if (priceRange === "800-1000" && (p.basePrice1Lb < 800 || p.basePrice1Lb > 1000)) {
        return false;
      }
      if (priceRange === "above-1000" && p.basePrice1Lb <= 1000) return false;

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.basePrice1Lb - b.basePrice1Lb;
      if (sortBy === "price-desc") return b.basePrice1Lb - a.basePrice1Lb;
      if (sortBy === "popular") return b.popularity - a.popularity;
      if (sortBy === "newest") return Number(b.isNewArrival) - Number(a.isNewArrival);
      // featured default
      return Number(b.isFeatured) - Number(a.isFeatured) || b.popularity - a.popularity;
    });
  }, [search, category, occasion, flavour, cakeType, priceRange, weight, tiers, sortBy]);

  const clearAllFilters = () => {
    setSearch("");
    setCategory(lockedCategory ?? "all");
    setOccasion("");
    setFlavour("");
    setCakeType("");
    setPriceRange("");
    setWeight("");
    setTiers("");
    setSortBy("featured");
  };

  const hasActiveFilters =
    Boolean(search || occasion || flavour || cakeType || priceRange || weight || tiers) ||
    (!lockedCategory && category !== "all");

  return (
    <div className="bg-[#FFF8F0] min-h-screen py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
            100% Eggless • Freshly Prepared
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-5xl font-bold text-[#24140F]">
            {pageTitle}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#3B2118]/80">{pageSubtitle}</p>
        </div>

        {/* Quick Category Pills (hidden if locked on dedicated landing page) */}
        {!lockedCategory && (
          <div className="flex flex-wrap gap-2 mb-6">
            {QUICK_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#3B2118] text-[#FFF8F0] shadow-xs"
                      : "bg-white text-[#3B2118] border border-[#3B2118]/15 hover:border-[#D5A45B]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Filter Toolbar */}
        <div className="rounded-3xl bg-white p-4 sm:p-5 border border-[#3B2118]/10 shadow-xs mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search */}
            <div className="md:col-span-4 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#3B2118]/45" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search cakes, flavours, themes..."
                className="w-full rounded-xl border border-[#3B2118]/15 bg-[#FFF8F0]/50 pl-10 pr-4 py-2.5 text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              />
            </div>

            {/* Category Dropdown */}
            {!lockedCategory && (
              <div className="md:col-span-2">
                <select
                  aria-label="Filter by category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#3B2118]/15 bg-[#FFF8F0]/50 px-3 py-2.5 text-xs sm:text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {cakeCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Occasion */}
            <div className={lockedCategory ? "md:col-span-3" : "md:col-span-2"}>
              <select
                aria-label="Filter by occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-xl border border-[#3B2118]/15 bg-[#FFF8F0]/50 px-3 py-2.5 text-xs sm:text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="">All Occasions</option>
                {occasions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Flavour */}
            <div className={lockedCategory ? "md:col-span-3" : "md:col-span-2"}>
              <select
                aria-label="Filter by flavour"
                value={flavour}
                onChange={(e) => setFlavour(e.target.value)}
                className="w-full rounded-xl border border-[#3B2118]/15 bg-[#FFF8F0]/50 px-3 py-2.5 text-xs sm:text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="">All Flavours</option>
                {flavours
                  .filter((f) => f.available)
                  .map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Sort */}
            <div className="md:col-span-2">
              <select
                aria-label="Sort cakes"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-[#3B2118]/15 bg-[#FFF8F0]/50 px-3 py-2.5 text-xs sm:text-sm font-medium text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="popular">Sort: Popularity</option>
                <option value="newest">Sort: New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Secondary Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#3B2118]/8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3B2118]/70">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#D5A45B]" /> Refine:
              </span>
              <select
                aria-label="Filter by price range"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="rounded-lg border border-[#3B2118]/15 bg-white px-2.5 py-1.5 text-xs text-[#24140F]"
              >
                <option value="">Any Price</option>
                <option value="under-800">Under ₹800</option>
                <option value="800-1000">₹800 – ₹1,000</option>
                <option value="above-1000">₹1,000+</option>
              </select>

              <select
                aria-label="Filter by weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="rounded-lg border border-[#3B2118]/15 bg-white px-2.5 py-1.5 text-xs text-[#24140F]"
              >
                <option value="">Any Weight</option>
                {[1, 2, 3, 4, 5].map((w) => (
                  <option key={w} value={String(w)}>
                    {w} LB Available
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by tiers"
                value={tiers}
                onChange={(e) => setTiers(e.target.value)}
                className="rounded-lg border border-[#3B2118]/15 bg-white px-2.5 py-1.5 text-xs text-[#24140F]"
              >
                <option value="">Any Tiers</option>
                <option value="Single Tier">Single Tier</option>
                <option value="Two Tier">Two Tier</option>
                <option value="Three Tier">Three Tier</option>
              </select>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="text-[#3B2118]/70">
                Showing <strong className="text-[#24140F]">{filteredProducts.length}</strong> cakes
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F5D9D5]/60 px-3 py-1 font-semibold text-[#24140F] hover:bg-[#F5D9D5]"
                >
                  <X className="h-3 w-3" /> Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center border border-[#3B2118]/10">
            <p className="font-serif text-2xl font-bold text-[#24140F]">
              No cakes matched those exact filters
            </p>
            <p className="mt-2 text-sm text-[#3B2118]/75">
              Try clearing a filter or customize a bespoke cake with your exact requirements.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-5 rounded-full bg-[#3B2118] px-6 py-2.5 text-xs font-semibold text-[#FFF8F0]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
