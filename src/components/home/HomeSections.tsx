"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Heart,
  Sparkles,
  Palette,
  Clock,
  Gift,
  Star,
  Instagram,
  MessageCircle,
  Check,
} from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { siteConfig } from "@/data/siteConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function FeaturedCakesSection() {
  const featured = products.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <section className="py-14 sm:py-18 bg-[#FFF8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
              Most Loved in Haridwar
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
              Featured Cakes
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-sm font-semibold text-[#3B2118] underline underline-offset-4 hover:text-[#D5A45B]"
          >
            View All Cakes →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseAndPromiseSection() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "100% Eggless Cakes",
      desc: "Every sponge, mousse, and frosting is crafted strictly egg-free with pure vegetarian ingredients.",
    },
    {
      icon: Heart,
      title: "Homemade Freshness",
      desc: "Baked fresh in small homemade batches after your order is placed — never stored in commercial freezers.",
    },
    {
      icon: Sparkles,
      title: "Premium Ingredients",
      desc: "Rich cocoa, pure dairy cream, aromatic Kashmiri saffron, roasted nuts, and seasonal fruits.",
    },
    {
      icon: Palette,
      title: "Custom Designs",
      desc: "Tailored colours, themes, multi-tier structures, edible photo prints, and heartfelt cake messages.",
    },
    {
      icon: Clock,
      title: "Freshly Prepared for Every Celebration",
      desc: "Timed preparation so your cake arrives looking pristine and tasting cloud-soft for your cutting moment.",
    },
    {
      icon: Gift,
      title: "Special Cakes for Every Occasion",
      desc: "From intimate birthdays and grand weddings to festive family pujas and sacred Bhog offerings.",
    },
  ];

  return (
    <>
      {/* Why Choose Cake Delight */}
      <section className="py-14 sm:py-18 bg-white border-y border-[#3B2118]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
              The Cake Delight Standard
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
              Why Choose Cake Delight?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-[#FFF8F0] p-6 border border-[#3B2118]/10 hover:border-[#D5A45B] transition-colors"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3B2118] text-[#D5A45B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#24140F]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#3B2118]/75 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Promise Editorial Banner */}
      <section className="py-14 sm:py-16 bg-[#24140F] text-[#FFF8F0]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D5A45B]">
            Our Promise
          </p>
          <blockquote className="font-serif text-3xl sm:text-5xl italic font-semibold leading-tight text-[#FFF8F0]">
            “{siteConfig.promise}”
          </blockquote>
          <p className="mx-auto max-w-xl text-sm text-[#FFF8F0]/75">
            Crafted with patience, hygiene, and warmth in our homemade kitchen in Haridwar.
          </p>
        </div>
      </section>
    </>
  );
}

export function BhogSpecialSection() {
  return (
    <section className="py-14 sm:py-18 bg-gradient-to-br from-[#FFF8F0] via-[#FFF8F0] to-[#F5D9D5]/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 rounded-[2.2rem] bg-white p-6 sm:p-10 shadow-luxury border border-[#D5A45B]/30">
          <div className="lg:col-span-6 overflow-hidden rounded-3xl">
            <img
              src="/images/cakes/bhog-traditional.webp"
              alt="Pure homemade eggless saffron pistachio cake prepared for festive celebrations and Bhog offerings"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5D9D5]/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#3B2118]">
              <Sparkles className="h-3.5 w-3.5 text-[#B6843B]" />
              Religious &amp; Bhog Special
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#24140F] leading-tight">
              Pure Homemade Eggless Cakes for Sacred Offerings &amp; Festivals
            </h2>

            <p className="text-sm sm:text-base text-[#3B2118]/80 leading-relaxed">
              In Haridwar, celebrations often begin with devotion. Our dedicated Bhog &amp; Festive
              cakes are prepared cleanly in a 100% eggless home kitchen using pure dairy cream,
              cardamom, saffron, pistachios, almonds, and fresh fruits — thoughtfully crafted for
              Janmashtami, Ganesh Chaturthi, Griha Pravesh, and family pujas.
            </p>

            <ul className="space-y-2 text-sm text-[#3B2118]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#D5A45B]" />
                100% eggless homemade preparation with fresh utensils
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#D5A45B]" />
                Saffron Kesar Pista, Rasmalai, Malai Rabri &amp; Fresh Fruit options
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#D5A45B]" />
                Custom gentle floral, dry-fruit, or minimal traditional decoration
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/shop?occasion=bhog"
                className="rounded-full bg-[#3B2118] px-6 py-3 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F] transition-colors"
              >
                Explore Bhog &amp; Festive Cakes
              </Link>
              <a
                href={buildGeneralWhatsAppUrl(
                  "Hello Cake Delight! I would like to enquire about a 100% eggless homemade cake for a Puja / Bhog offering."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3B2118]/25 px-6 py-3 text-sm font-semibold text-[#3B2118] hover:border-[#D5A45B] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#D5A45B]" />
                Discuss Custom Bhog Order
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReviewsAndInstagramSection() {
  const [contactInput, setContactInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Sample placeholder structure ready for verified customer testimonials
  const reviewPlaceholders = [
    {
      slot: "Sample Testimonial Slot 1",
      occasion: "Birthday Celebration — Shivalik Nagar, Haridwar",
      quote:
        "[Replace with verified customer review — e.g. feedback on cake freshness, eggless softness, custom design accuracy, and delivery experience.]",
      author: "Customer Name Placeholder",
    },
    {
      slot: "Sample Testimonial Slot 2",
      occasion: "Anniversary Cake — Ranipur More, Haridwar",
      quote:
        "[Replace with verified customer review — e.g. feedback on Lotus Biscoff or Red Velvet flavour, icing balance, and presentation.]",
      author: "Customer Name Placeholder",
    },
    {
      slot: "Sample Testimonial Slot 3",
      occasion: "Festive / Bhog Offering — Kankhal, Haridwar",
      quote:
        "[Replace with verified customer review — e.g. feedback on Rasmalai / Kesar Pista cake prepared cleanly for a family celebration or puja.]",
      author: "Customer Name Placeholder",
    },
  ];

  const galleryImages = [
    { src: "/images/cakes/birthday-designer.webp", alt: "Pastel rosette birthday cake" },
    { src: "/images/cakes/chocolate-truffle.webp", alt: "Belgian dark chocolate truffle cake" },
    { src: "/images/cakes/rasmalai-indian.webp", alt: "Royal Rasmalai pistachio cake" },
    { src: "/images/cakes/anniversary-heart.webp", alt: "Crimson rose anniversary cake" },
    { src: "/images/cakes/biscoff-caramel.webp", alt: "Lotus Biscoff caramel drip cake" },
    { src: "/images/cakes/wedding-luxury.webp", alt: "Three-tier blush rose wedding cake" },
  ];

  const handleVipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubscribed(true);
  };

  return (
    <>
      {/* Customer Reviews (Editable Placeholders) */}
      <section className="py-14 sm:py-18 bg-white border-t border-[#3B2118]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
              Community Stories
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
              Customer Reviews
            </h2>
            <p className="mt-2 text-xs text-[#3B2118]/65">
              Template slots ready to be populated with verified Haridwar customer testimonials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewPlaceholders.map((rev) => (
              <article
                key={rev.slot}
                className="flex flex-col justify-between rounded-3xl bg-[#FFF8F0] p-6 border border-[#3B2118]/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex gap-0.5 text-[#D5A45B]" aria-label="5 star rating template">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="h-4 w-4 fill-[#D5A45B]" />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#3B2118]/50">
                      {rev.slot}
                    </span>
                  </div>
                  <p className="text-sm text-[#3B2118]/85 italic leading-relaxed">{rev.quote}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#3B2118]/10">
                  <p className="font-serif text-base font-bold text-[#24140F]">{rev.author}</p>
                  <p className="text-xs text-[#3B2118]/65">{rev.occasion}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-14 sm:py-18 bg-[#FFF8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
                Fresh From Our Kitchen
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
                Celebrations on Instagram
              </h2>
            </div>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-[#3B2118]/20 px-5 py-2.5 text-xs font-semibold text-[#24140F] hover:border-[#D5A45B] transition-colors self-start sm:self-auto"
            >
              <Instagram className="h-4 w-4 text-[#D5A45B]" />
              Follow {siteConfig.instagramHandle}
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {galleryImages.map((img, i) => (
              <a
                key={i}
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl bg-white border border-[#3B2118]/10"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#24140F]/0 group-hover:bg-[#24140F]/30 transition-colors flex items-center justify-center">
                  <Instagram className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / WhatsApp VIP Updates CTA */}
      <section className="py-14 bg-white border-t border-[#3B2118]/8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <div className="rounded-[2rem] bg-gradient-to-br from-[#3B2118] to-[#24140F] p-8 sm:p-12 text-[#FFF8F0] shadow-luxury">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5A45B]">
              Seasonal Flavours &amp; Festive Pre-Orders
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold">
              Stay Connected With Cake Delight
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#FFF8F0]/80">
              Receive updates on limited seasonal fruit cakes, Diwali &amp; Holi hampers, and custom
              order slots in Haridwar.
            </p>

            {subscribed ? (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-6 py-3 text-sm text-[#F5D9D5]">
                <Check className="h-4 w-4 text-[#D5A45B]" />
                Thank you! Reach out on WhatsApp anytime to confirm festive pre-orders.
              </div>
            ) : (
              <form
                onSubmit={handleVipSubmit}
                className="mx-auto mt-6 flex max-w-md flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="text"
                  required
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Enter your email or WhatsApp number"
                  className="flex-1 rounded-full bg-white px-5 py-3 text-sm text-[#24140F] placeholder:text-[#3B2118]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#D5A45B] px-6 py-3 text-sm font-semibold text-[#24140F] hover:bg-[#e1b570] transition-colors cursor-pointer"
                >
                  Join Updates
                </button>
              </form>
            )}

            <div className="mt-5">
              <a
                href={buildGeneralWhatsAppUrl(
                  "Hello Cake Delight! Please add me to your festive & seasonal flavour updates."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D5A45B] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Or message us directly on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
