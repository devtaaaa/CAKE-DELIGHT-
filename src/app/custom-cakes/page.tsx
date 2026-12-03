import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight, MessageCircle } from "lucide-react";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Customize Your Cake — Bespoke 100% Eggless Studio",
  description:
    "Design your own 100% eggless cake in Haridwar: choose weight (1-5 LB), tiers, flavour, colours, theme, photo print and custom message.",
};

export default function CustomCakesPage() {
  return (
    <div className="bg-[#FFF8F0]">
      {/* Bespoke Studio Banner */}
      <section className="bg-[#24140F] text-[#FFF8F0] py-12 sm:py-16 border-b border-[#D5A45B]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#D5A45B]">
              <Sparkles className="h-3.5 w-3.5" /> Bespoke Cake Studio
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
              Customize Your Dream 100% Eggless Cake
            </h1>
            <p className="text-sm sm:text-base text-[#FFF8F0]/80 leading-relaxed">
              Choose your weight from 1 to 5 LB, select Single, Two, or Three Tiers, pick from 35+
              gourmet &amp; Indian special flavours, upload a reference photo, and add personalized
              toppers &amp; messages.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/product/bespoke-customized-dream-cake"
                className="inline-flex items-center gap-2 rounded-full bg-[#D5A45B] px-7 py-3.5 text-sm font-semibold text-[#24140F] hover:bg-[#e5b873] transition-colors"
              >
                Open Full Bespoke Customizer
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildGeneralWhatsAppUrl(
                  "Hello Cake Delight! I have a custom cake design in mind and would like to share a reference photo."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FFF8F0]/25 px-6 py-3.5 text-sm font-semibold text-[#FFF8F0] hover:border-[#D5A45B]"
              >
                <MessageCircle className="h-4 w-4 text-[#D5A45B]" />
                Send Design on WhatsApp
              </a>
            </div>
          </div>

          <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-[#D5A45B]/30 shadow-2xl">
            <img
              src="/images/cakes/designer-floral.webp"
              alt="Custom palette-knife floral eggless cake"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="py-16 text-center text-sm">Loading Custom Cakes...</div>}>
        <ShopCatalog
          lockedCategory="customized-cakes"
          pageTitle="Customizable Cake Bases"
          pageSubtitle="Pick any base below to customize flavour, weight, colour, tiers, photo prints, and celebration add-ons."
        />
      </Suspense>
    </div>
  );
}
