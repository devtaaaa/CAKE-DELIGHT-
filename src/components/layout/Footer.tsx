import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Instagram, Heart } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-[#24140F] text-[#FFF8F0] pt-16 pb-24 sm:pb-12 border-t border-[#D5A45B]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div>
              <span className="font-serif text-2xl font-bold tracking-[0.14em] text-[#FFF8F0]">
                {siteConfig.brandName}
              </span>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#D5A45B]">
                100% Eggless Homemade Bakery
              </p>
            </div>
            <p className="font-serif text-lg italic text-[#F5D9D5]">
              “{siteConfig.tagline}”
            </p>
            <p className="text-sm text-[#FFF8F0]/75 leading-relaxed">
              Freshly prepared, pure eggless homemade cakes crafted with love for birthdays,
              anniversaries, weddings, festivals, and sacred Bhog offerings.
            </p>
          </div>

          {/* Quick Shop */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#D5A45B] mb-4">
              Explore Cakes
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF8F0]/80">
              <li>
                <Link href="/shop" className="hover:text-[#D5A45B] transition-colors">
                  Shop All Cakes
                </Link>
              </li>
              <li>
                <Link href="/birthday-cakes" className="hover:text-[#D5A45B] transition-colors">
                  Birthday Cakes
                </Link>
              </li>
              <li>
                <Link href="/anniversary-cakes" className="hover:text-[#D5A45B] transition-colors">
                  Anniversary Cakes
                </Link>
              </li>
              <li>
                <Link href="/wedding-cakes" className="hover:text-[#D5A45B] transition-colors">
                  Wedding Cakes
                </Link>
              </li>
              <li>
                <Link href="/designer-cakes" className="hover:text-[#D5A45B] transition-colors">
                  Designer Cakes
                </Link>
              </li>
              <li>
                <Link href="/custom-cakes" className="hover:text-[#D5A45B] transition-colors">
                  Customized Cakes
                </Link>
              </li>
            </ul>
          </div>

          {/* Information & Policies */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#D5A45B] mb-4">
              Bakery Info
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF8F0]/80">
              <li>
                <Link href="/about" className="hover:text-[#D5A45B] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D5A45B] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#D5A45B] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-[#D5A45B] transition-colors">
                  Delivery Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#D5A45B] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#D5A45B] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Connect */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#D5A45B]">
              Connect With Us
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#FFF8F0]/80">
              <MapPin className="h-4 w-4 text-[#D5A45B] shrink-0 mt-1" />
              <span>{siteConfig.location}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#FFF8F0]/80">
              <MessageCircle className="h-4 w-4 text-[#D5A45B] shrink-0 mt-1" />
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D5A45B] transition-colors break-all"
              >
                WhatsApp: {siteConfig.whatsappNumberPlaceholder}
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#FFF8F0]/80">
              <Instagram className="h-4 w-4 text-[#D5A45B] shrink-0 mt-1" />
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D5A45B] transition-colors"
              >
                Instagram: {siteConfig.instagramHandle}
              </a>
            </div>
            <p className="text-xs text-[#FFF8F0]/60">{siteConfig.hours}</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF8F0]/60">
          <p>© {new Date().getFullYear()} Cake Delight, Haridwar. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Crafted 100% Eggless with <Heart className="h-3.5 w-3.5 text-[#F5D9D5] fill-[#F5D9D5]" /> in Haridwar
          </p>
        </div>
      </div>
    </footer>
  );
}
