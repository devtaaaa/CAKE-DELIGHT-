"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { occasions } from "@/data/occasions";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Header() {
  const router = useRouter();
  const { totalItemsCount, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [occasionsOpen, setOccasionsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
      {/* Top 100% Eggless Announcement Ribbon */}
      <div className="bg-[#24140F] text-[#FFF8F0] text-[11px] sm:text-xs py-1.5 px-4 text-center tracking-wide">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-[#D5A45B]" />
          100% Eggless & Homemade with Love • Serving Haridwar, Uttarakhand
        </span>
      </div>

      {/* Main Sticky Shrinking Navigation */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#FFF8F0]/95 backdrop-blur-md shadow-md border-[#3B2118]/10 py-2.5"
            : "bg-[#FFF8F0]/90 backdrop-blur-sm border-[#3B2118]/8 py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile Hamburger + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden rounded-full p-2 text-[#24140F] hover:bg-[#F5D9D5]/60 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/" className="group flex flex-col leading-none">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#24140F]">
                CAKE DELIGHT
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-[#B6843B] mt-0.5">
                100% Eggless Patisserie
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3B2118]">
            <Link href="/" className="hover:text-[#D5A45B] transition-colors">
              Home
            </Link>
            <Link href="/shop" className="hover:text-[#D5A45B] transition-colors">
              Shop
            </Link>

            {/* Occasions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOccasionsOpen(true)}
              onMouseLeave={() => setOccasionsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setOccasionsOpen((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-[#D5A45B] transition-colors py-1"
                aria-expanded={occasionsOpen}
              >
                Occasions
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {occasionsOpen && (
                <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2 w-[540px] z-50">
                  <div className="rounded-2xl bg-white p-5 shadow-luxury border border-[#3B2118]/10 grid grid-cols-2 gap-2">
                    {occasions.map((occ) => (
                      <Link
                        key={occ.id}
                        href={occ.shopQuery}
                        onClick={() => setOccasionsOpen(false)}
                        className="flex items-center gap-3 rounded-xl p-2 hover:bg-[#FFF8F0] transition-colors"
                      >
                        <img
                          src={occ.image}
                          alt={occ.title}
                          className="h-10 w-10 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#24140F] truncate">
                            {occ.title}
                          </p>
                          <p className="text-[11px] text-[#3B2118]/65 truncate">
                            Explore cakes →
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/custom-cakes" className="hover:text-[#D5A45B] transition-colors">
              Customize Your Cake
            </Link>
            <Link href="/about" className="hover:text-[#D5A45B] transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-[#D5A45B] transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2 text-[#24140F] hover:bg-[#F5D9D5]/60 transition-colors"
              aria-label="Search cakes"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={openDrawer}
              className="relative rounded-full p-2 text-[#24140F] hover:bg-[#F5D9D5]/60 transition-colors"
              aria-label="Open shopping cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItemsCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#3B2118] px-1 text-[10px] font-bold text-[#FFF8F0]">
                  {totalItemsCount}
                </span>
              )}
            </button>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#3B2118] px-4 py-2 text-xs font-semibold text-[#FFF8F0] hover:bg-[#24140F] transition-colors shadow-sm"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#D5A45B]" />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#24140F]/55 backdrop-blur-xs px-4 pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search cakes"
        >
          <div className="w-full max-w-xl rounded-3xl bg-[#FFF8F0] p-6 shadow-2xl border border-[#3B2118]/15">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#24140F]">
                Search Cake Delight
              </h2>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full p-1.5 text-[#3B2118] hover:bg-[#F5D9D5]"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Rasmalai, Chocolate Truffle, Wedding, Bhog..."
                className="flex-1 rounded-full border border-[#3B2118]/20 bg-white px-5 py-3 text-sm text-[#24140F] focus:border-[#D5A45B] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#3B2118] px-6 py-3 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F]"
              >
                Search
              </button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Rasmalai", "Chocolate Truffle", "Biscoff", "Birthday", "Wedding", "Bhog"].map(
                (tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/shop?search=${encodeURIComponent(tag)}`);
                    }}
                    className="rounded-full bg-white px-3 py-1 text-xs text-[#3B2118] border border-[#3B2118]/12 hover:border-[#D5A45B]"
                  >
                    {tag}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-[#24140F]/55 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-[#FFF8F0] p-6 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-5 border-b border-[#3B2118]/10">
              <span className="font-serif text-xl font-bold tracking-[0.14em] text-[#24140F]">
                CAKE DELIGHT
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full p-2 text-[#3B2118] hover:bg-[#F5D9D5]/60"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-3 text-base font-medium text-[#24140F]">
              {[
                { label: "Home", href: "/" },
                { label: "Shop All Cakes", href: "/shop" },
                { label: "Birthday Cakes", href: "/birthday-cakes" },
                { label: "Anniversary Cakes", href: "/anniversary-cakes" },
                { label: "Wedding Cakes", href: "/wedding-cakes" },
                { label: "Designer Cakes", href: "/designer-cakes" },
                { label: "Customize Your Cake", href: "/custom-cakes" },
                { label: "About Us", href: "/about" },
                { label: "Delivery Info", href: "/delivery" },
                { label: "FAQs", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 hover:bg-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-[#3B2118]/10">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2118] px-5 py-3 text-sm font-semibold text-[#FFF8F0]"
              >
                <MessageCircle className="h-4 w-4 text-[#D5A45B]" />
                Order on WhatsApp
              </a>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />
        </div>
      )}

      {/* Optional Mobile Sticky Quick CTA */}
      <div className="fixed bottom-3 inset-x-3 z-30 flex items-center justify-between gap-2 rounded-full bg-[#24140F]/95 px-4 py-2.5 text-[#FFF8F0] shadow-xl backdrop-blur-md sm:hidden border border-[#D5A45B]/30">
        <Link href="/shop" className="text-xs font-medium text-[#FFF8F0]/90 pl-1">
          Explore 100% Eggless Cakes
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-[#FFF8F0]"
          >
            Bag ({totalItemsCount})
          </Link>
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#D5A45B] px-3.5 py-1.5 text-xs font-semibold text-[#24140F]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
