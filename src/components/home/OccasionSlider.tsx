"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { occasions } from "@/data/occasions";

export function OccasionSlider() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(300, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-14 sm:py-18 bg-[#FFF8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
              Celebration Gallery
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
              Every Celebration Deserves a Cake
            </h2>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByCards("left")}
              className="rounded-full border border-[#3B2118]/20 bg-white p-2.5 text-[#3B2118] hover:border-[#D5A45B] hover:bg-[#F5D9D5]/30 transition-colors"
              aria-label="Scroll occasions left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards("right")}
              className="rounded-full border border-[#3B2118]/20 bg-white p-2.5 text-[#3B2118] hover:border-[#D5A45B] hover:bg-[#F5D9D5]/30 transition-colors"
              aria-label="Scroll occasions right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Slider */}
        <div
          ref={scrollerRef}
          tabIndex={0}
          role="region"
          aria-label="Celebration occasions slider"
          className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth focus:outline-none"
        >
          {occasions.map((occ) => (
            <article
              key={occ.id}
              className="occasion-slide-item cake-card snap-start shrink-0 w-[265px] sm:w-[295px] flex flex-col overflow-hidden rounded-3xl bg-white border border-[#3B2118]/10 shadow-sm hover:shadow-luxury transition-shadow"
            >
              <div className="overflow-hidden bg-[#FFF8F0]">
                <img
                  src={occ.image}
                  alt={`${occ.title} eggless cake`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-bold text-[#24140F]">
                  <Link href={occ.shopQuery} className="card-link focus:outline-none">
                    {occ.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-xs text-[#3B2118]/75 leading-relaxed flex-1">
                  {occ.description}
                </p>
                <footer className="mt-4 pt-3 border-t border-[#3B2118]/8">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3B2118]">
                    Explore Cakes
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D5A45B]" />
                  </span>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
