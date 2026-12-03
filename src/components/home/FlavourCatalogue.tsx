"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Sparkles, CheckCircle2, Clock } from "lucide-react";
import { FLAVOUR_GROUPS, FlavourGroup, flavours } from "@/data/flavours";
import { formatINR } from "@/data/pricing";

export function FlavourCatalogue() {
  const [activeGroup, setActiveGroup] = useState<"All" | FlavourGroup>("All");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const visibleFlavours = useMemo(() => {
    return flavours.filter((f) => {
      if (activeGroup !== "All" && f.group !== activeGroup) return false;
      if (onlyAvailable && !f.available) return false;
      return true;
    });
  }, [activeGroup, onlyAvailable]);

  return (
    <section id="flavours" className="py-14 sm:py-18 bg-white border-y border-[#3B2118]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
              35+ Gourmet Creations
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
              Complete Cake Flavour Catalogue
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#3B2118]/75">
              Select from classic favourites, luxury gourmet infusions, authentic Indian specialities,
              and seasonal harvests. Flavour availability is updated according to seasonal ingredients.
            </p>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#3B2118] cursor-pointer self-start lg:self-auto rounded-full bg-[#FFF8F0] px-4 py-2 border border-[#3B2118]/12">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="accent-[#3B2118] h-4 w-4 rounded"
            />
            Show currently available only
          </label>
        </div>

        {/* Group Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(["All", ...FLAVOUR_GROUPS] as const).map((grp) => {
            const count =
              grp === "All"
                ? flavours.length
                : flavours.filter((f) => f.group === grp).length;
            const active = activeGroup === grp;
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setActiveGroup(grp)}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#3B2118] text-[#FFF8F0] shadow-sm"
                    : "bg-[#FFF8F0] text-[#3B2118] border border-[#3B2118]/15 hover:border-[#D5A45B]"
                }`}
              >
                {grp} ({count})
              </button>
            );
          })}
        </div>

        {/* Flavour Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleFlavours.map((flavour) => (
            <article
              key={flavour.id}
              className={`group flex items-start gap-3.5 rounded-2xl p-3.5 border transition-all ${
                flavour.available
                  ? "bg-[#FFF8F0]/65 border-[#3B2118]/10 hover:bg-white hover:shadow-md"
                  : "bg-stone-50 border-stone-200 opacity-85"
              }`}
            >
              <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-xl border border-[#3B2118]/10">
                <img
                  src={flavour.image}
                  alt={`${flavour.name} eggless cake`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 right-1 h-3 w-3 rounded-full ring-2 ring-white"
                  style={{ backgroundColor: flavour.accentHex }}
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B6843B]">
                    {flavour.group}
                  </span>
                  {flavour.available ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" /> Available
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700">
                      <Clock className="h-3 w-3" /> Seasonal
                    </span>
                  )}
                </div>

                <h3 className="mt-0.5 font-serif text-lg font-bold text-[#24140F] leading-snug">
                  {flavour.name}
                </h3>
                <p className="mt-1 text-[11px] text-[#3B2118]/75 line-clamp-2 leading-relaxed">
                  {flavour.description}
                </p>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#3B2118]">
                    {flavour.surchargePerLb === 0
                      ? "Classic Base"
                      : `+${formatINR(flavour.surchargePerLb)}/LB`}
                  </span>
                  {flavour.available ? (
                    <Link
                      href={`/shop?flavour=${flavour.id}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3B2118] hover:text-[#D5A45B]"
                    >
                      <Sparkles className="h-3 w-3 text-[#D5A45B]" />
                      Select Cakes →
                    </Link>
                  ) : (
                    <span className="text-[10px] text-[#3B2118]/60 italic">
                      {flavour.availabilityNote ?? "On advance request"}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
