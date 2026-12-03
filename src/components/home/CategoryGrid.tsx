import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cakeCategories } from "@/data/occasions";

export function CategoryGrid() {
  return (
    <section className="py-14 sm:py-18 bg-[#FFF8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
            Curated Collections
          </p>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
            Explore Our Cake Categories
          </h2>
          <p className="mt-2.5 text-sm text-[#3B2118]/75">
            Every collection is baked fresh to order, 100% eggless, and crafted with homemade care.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {cakeCategories.map((cat) => (
            <article
              key={cat.id}
              className="cake-card group overflow-hidden rounded-3xl bg-white border border-[#3B2118]/10 shadow-xs hover:shadow-luxury transition-all duration-300"
            >
              <div className="overflow-hidden bg-[#FFF8F0]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#24140F] group-hover:text-[#B6843B] transition-colors">
                  <Link href={cat.href} className="card-link focus:outline-none">
                    {cat.name}
                  </Link>
                </h3>
                <p className="mt-0.5 text-xs text-[#3B2118]/70">{cat.subtitle}</p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#3B2118]">
                  Browse <ArrowRight className="h-3 w-3 text-[#D5A45B]" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
