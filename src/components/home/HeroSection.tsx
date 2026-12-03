"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/data/siteConfig";

export function HeroSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 12 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative overflow-hidden bg-[#FFF8F0] border-b border-[#3B2118]/10"
    >
      {/* Background Bakery Kitchen Environment + Warm Editorial Vignette */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/images/hero/bakery-kitchen.webp"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-28 scale-105"
          style={{
            transform: `translate3d(${tilt.x * -0.35}px, ${tilt.y * -0.35}px, 0) scale(1.06)`,
            transition: "transform 0.35s ease-out",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF8F0] via-[#FFF8F0]/90 to-[#FFF8F0]/55 lg:to-[#FFF8F0]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8F0] via-transparent to-[#FFF8F0]/75" />
      </div>

      {/* Soft Glowing Editorial Highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-12 h-96 w-96 rounded-full bg-[#D5A45B]/20 blur-3xl animate-pulse-soft"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-[#F5D9D5]/55 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* LEFT COLUMN: Editorial Headline, Copy, Dual CTAs & Trust Indicators */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#D5A45B]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B2118] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D5A45B]" />
              Haridwar’s Homemade Eggless Patisserie
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#24140F] leading-[1.08] tracking-tight">
              Cakes Made With Love,{" "}
              <span className="italic text-[#3B2118]">Memories Made Forever.</span>
            </h1>

            <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-[#3B2118]/85 leading-relaxed">
              Celebrate every little and big moment with freshly homemade, 100% eggless cakes
              from Cake Delight.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <Link
                href="/shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#3B2118] px-7 py-3.5 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F] shadow-luxury transition-all hover:-translate-y-0.5"
              >
                Explore Our Cakes
                <ArrowRight className="h-4 w-4 text-[#D5A45B]" />
              </Link>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#3B2118]/25 px-7 py-3.5 text-sm font-semibold text-[#24140F] hover:border-[#D5A45B] hover:bg-[#F5D9D5]/25 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4 text-[#D5A45B]" />
                Order on WhatsApp
              </a>
            </div>

            {/* Three Trust Indicators */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2.5 text-xs sm:text-sm font-medium text-[#3B2118]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#D5A45B]" />
                {siteConfig.trustIndicators[0]}
              </span>
              <span className="hidden sm:inline text-[#D5A45B]">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-4 w-4 text-[#D5A45B]" />
                {siteConfig.trustIndicators[1]}
              </span>
              <span className="hidden sm:inline text-[#D5A45B]">|</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#D5A45B]" />
                {siteConfig.trustIndicators[2]}
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Layered 3D Composition featuring the Exact Supplied Baker PNG */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[420px] sm:min-h-[500px] lg:min-h-[560px]">
            {/* Layer 1: Warm Aura Halo Behind Character */}
            <div
              aria-hidden="true"
              className="absolute inset-8 sm:inset-12 rounded-full bg-gradient-to-tr from-[#F5D9D5]/75 via-[#FFF8F0]/60 to-[#D5A45B]/30 blur-2xl"
              style={{
                transform: `translate3d(${tilt.x * 0.25}px, ${tilt.y * 0.25}px, 0)`,
              }}
            />

            {/* Layer 2: Independent 3D Floating Birthday Cake */}
            <div
              className="absolute left-1 sm:left-4 top-6 sm:top-8 z-20 animate-float-cake"
              style={{
                transform: `translate3d(${tilt.x * 0.9}px, ${tilt.y * 0.9}px, 0)`,
                transition: "transform 0.25s ease-out",
              }}
            >
              <div className="relative h-32 w-32 sm:h-44 sm:w-44 rounded-full p-1.5 bg-gradient-to-br from-[#D5A45B]/80 via-[#FFF8F0] to-[#F5D9D5] shadow-cake-float">
                <img
                  src="/images/hero/floating-cake.webp"
                  alt="3D floating handmade eggless designer birthday cake"
                  className="h-full w-full rounded-full object-cover"
                />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#24140F] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-[#FFF8F0] shadow-md">
                  Freshly Piped
                </span>
              </div>
              {/* Realistic Cake Float Shadow */}
              <div
                aria-hidden="true"
                className="mx-auto mt-3 h-3 w-24 rounded-full bg-[#24140F]/20 blur-md"
              />
            </div>

            {/* Layer 2B: Floating Decorative Cream Elements, Cake Crumbs & Golden Particles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                transform: `translate3d(${tilt.x * 1.1}px, ${tilt.y * 1.1}px, 0)`,
                transition: "transform 0.3s ease-out",
              }}
            >
              {/* Piped Cream Swirl SVG Top Right */}
              <svg
                viewBox="0 0 80 80"
                className="absolute right-4 sm:right-8 top-8 h-12 w-12 sm:h-16 sm:w-16 animate-float-particle drop-shadow-md"
              >
                <defs>
                  <radialGradient id="creamSwirl1" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="70%" stopColor="#FFF0E5" />
                    <stop offset="100%" stopColor="#EBD2C8" />
                  </radialGradient>
                </defs>
                <path
                  d="M40 10 C48 22, 62 28, 60 44 C58 58, 48 66, 40 66 C32 66, 20 58, 20 44 C20 28, 34 22, 40 10 Z"
                  fill="url(#creamSwirl1)"
                />
                <circle cx="40" cy="46" r="16" fill="url(#creamSwirl1)" opacity="0.7" />
              </svg>

              {/* Blush Cream Dollop Bottom Right */}
              <svg
                viewBox="0 0 64 64"
                className="absolute right-3 sm:right-10 bottom-20 h-10 w-10 sm:h-12 sm:w-12 animate-float-slow drop-shadow-md"
                style={{ animationDelay: "1.2s" }}
              >
                <circle cx="32" cy="36" r="18" fill="#F5D9D5" />
                <path d="M32 10 Q42 22 44 34 Q32 42 20 34 Q22 22 32 10 Z" fill="#FFF8F0" />
              </svg>

              {/* Golden Particles */}
              <span className="absolute left-1/4 top-4 h-3 w-3 rounded-full bg-[#D5A45B] shadow-[0_0_12px_#D5A45B] animate-float-particle" />
              <span
                className="absolute right-1/4 top-20 h-2 w-2 rounded-full bg-[#D5A45B] shadow-[0_0_10px_#D5A45B] animate-float-particle"
                style={{ animationDelay: "0.8s" }}
              />
              <span
                className="absolute left-12 bottom-28 h-2.5 w-2.5 rounded-full bg-[#D5A45B]/90 shadow-[0_0_10px_#D5A45B] animate-float-particle"
                style={{ animationDelay: "1.8s" }}
              />
              <span
                className="absolute right-12 top-1/2 h-2 w-2 rounded-full bg-[#FFF8F0] ring-2 ring-[#D5A45B]/70 animate-float-particle"
                style={{ animationDelay: "2.3s" }}
              />

              {/* Subtle Chocolate & Sponge Cake Crumbs */}
              <span className="absolute left-8 bottom-14 h-2.5 w-3 rounded-sm rotate-12 bg-[#3B2118]/80 shadow-xs animate-float-slow" />
              <span className="absolute left-20 bottom-10 h-1.5 w-2 rounded-full bg-[#B6843B]/80 animate-float-slow" />
              <span className="absolute right-16 bottom-10 h-2 w-2.5 -rotate-12 rounded-sm bg-[#3B2118]/75 animate-float-slow" />
              <span className="absolute right-1/3 top-6 h-1.5 w-1.5 rounded-full bg-[#3B2118]/60" />
            </div>

            {/* Layer 3: Exact Supplied Character PNG (Unmodified Person, Transparent Backdrop) */}
            <div
              className="relative z-30 flex flex-col items-center justify-end animate-float-slow"
              style={{
                transform: `translate3d(${tilt.x * 0.55}px, ${tilt.y * 0.45}px, 0)`,
                transition: "transform 0.2s ease-out",
              }}
            >
              <img
                src="/images/hero/baker-transparent.png"
                alt="Cake Delight artisan pastry chef piping fresh cream onto an eggless chocolate strawberry cake"
                className="h-[360px] sm:h-[440px] lg:h-[510px] w-auto object-contain shadow-floating select-none"
                draggable={false}
              />
              {/* Realistic Ground Ambient Shadow */}
              <div
                aria-hidden="true"
                className="-mt-3 h-5 w-56 sm:w-72 rounded-full bg-[#24140F]/28 blur-lg"
              />
            </div>

            {/* Layer 4: Foreground Floating Highlight Pill */}
            <div
              className="absolute right-2 sm:right-4 bottom-6 z-40 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-luxury border border-[#D5A45B]/35"
              style={{
                transform: `translate3d(${tilt.x * 1.2}px, ${tilt.y * 0.8}px, 0)`,
                transition: "transform 0.25s ease-out",
              }}
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#B6843B] font-semibold">
                Pure Eggless Craft
              </p>
              <p className="font-serif text-sm sm:text-base font-bold text-[#24140F]">
                Customised for Your Moment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
