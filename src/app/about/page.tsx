import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Heart, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About Cake Delight — 100% Eggless Homemade Bakery",
  description:
    "Discover the story of Cake Delight in Haridwar — 100% eggless, lovingly homemade cakes crafted for birthdays, weddings, festivals, and sacred celebrations.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FFF8F0]">
      {/* Hero Story */}
      <section className="py-14 sm:py-20 border-b border-[#3B2118]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B6843B] border border-[#D5A45B]/35">
              <Heart className="h-3.5 w-3.5 text-[#D5A45B]" />
              Our Story
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#24140F] leading-tight">
              Homemade Happiness, One Slice at a Time.
            </h1>
            <p className="text-base sm:text-lg text-[#3B2118]/85 leading-relaxed">
              At Cake Delight, we believe every celebration deserves something special. Our cakes
              are lovingly homemade, completely eggless and prepared to bring happiness to your
              special moments. From birthdays and anniversaries to weddings and festive
              celebrations, we make every cake with care, creativity and a passion for great taste.
            </p>
            <p className="text-sm sm:text-base text-[#3B2118]/75 leading-relaxed">
              Serving families across {siteConfig.location}, we bake strictly to order in small
              batches so every sponge stays tender, fragrant, and freshly frosted for your table —
              whether it is a joyful midnight birthday surprise or a serene family Bhog offering.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#3B2118] px-7 py-3.5 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F]"
              >
                Explore Our Cakes <ArrowRight className="h-4 w-4 text-[#D5A45B]" />
              </Link>
              <Link
                href="/custom-cakes"
                className="inline-flex items-center gap-2 rounded-full border border-[#3B2118]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#24140F]"
              >
                Customize Your Cake
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative rounded-[2.5rem] bg-gradient-to-b from-[#F5D9D5]/45 to-white p-6 sm:p-8 border border-[#3B2118]/10 shadow-luxury max-w-md w-full flex flex-col items-center">
              <img
                src="/images/hero/baker-transparent.png"
                alt="Cake Delight artisan pastry maker decorating a homemade eggless cake"
                className="h-[380px] sm:h-[430px] w-auto object-contain shadow-floating"
              />
              <div className="mt-4 text-center">
                <p className="font-serif text-xl font-bold text-[#24140F]">
                  “{siteConfig.promise}”
                </p>
                <p className="text-xs text-[#B6843B] mt-1 uppercase tracking-widest">
                  100% Eggless • Haridwar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Strictly 100% Eggless Kitchen",
              text: "Every cake, cupcake, ganache, and mousse is crafted without eggs, making our menu suitable for vegetarian families and sacred occasions.",
            },
            {
              icon: Sparkles,
              title: "Baked Fresh on Order",
              text: "We never rely on week-old bakery display stock. Your sponge is mixed, baked, filled, and decorated specifically for your celebration date.",
            },
            {
              icon: Heart,
              title: "Personal Attention to Every Detail",
              text: "From colour-matching wedding florals to writing a heartfelt message, we work directly with you via WhatsApp to get every detail right.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-3xl bg-[#FFF8F0] p-7 border border-[#3B2118]/10 space-y-3"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3B2118] text-[#D5A45B]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#24140F]">{card.title}</h2>
                <p className="text-sm text-[#3B2118]/80 leading-relaxed">{card.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
