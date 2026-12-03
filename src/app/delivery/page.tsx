import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Truck, Clock, MapPin, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Delivery Information — Haridwar",
  description:
    "Delivery zones, time slots, advance notice guidelines, and freshness care for Cake Delight orders across Haridwar, Uttarakhand.",
};

export default function DeliveryPage() {
  return (
    <div className="bg-[#FFF8F0] py-12 sm:py-16 min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
            Haridwar Service Guide
          </p>
          <h1 className="mt-1.5 font-serif text-4xl sm:text-5xl font-bold text-[#24140F]">
            Delivery Information &amp; Policy
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#3B2118]/80 max-w-2xl">
            Every Cake Delight creation is prepared fresh to order in our homemade kitchen. Here is
            how delivery and pickup scheduling works in Haridwar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF8F0] text-[#B6843B]">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#24140F]">
              Service Areas in Haridwar
            </h2>
            <ul className="space-y-1.5 text-sm text-[#3B2118]/80 list-disc pl-5">
              {siteConfig.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF8F0] text-[#B6843B]">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#24140F]">Delivery Time Slots</h2>
            <ul className="space-y-1.5 text-sm text-[#3B2118]/80 list-disc pl-5">
              {siteConfig.deliveryTimeSlots.map((slot) => (
                <li key={slot}>{slot}</li>
              ))}
            </ul>
            <p className="text-xs text-[#3B2118]/65 pt-1">
              Exact slot availability and any distance delivery charges are confirmed directly on
              WhatsApp before your order is finalized.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF8F0] text-[#B6843B]">
              <Truck className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#24140F]">
              Advance Booking Guidelines
            </h2>
            <p className="text-sm text-[#3B2118]/80 leading-relaxed">
              • <strong>Classic &amp; Signature Cakes (1–2 LB):</strong> Minimum 12–24 hours notice
              recommended.<br />
              • <strong>Designer, Photo &amp; Theme Cakes:</strong> 24–48 hours advance notice.<br />
              • <strong>Multi-Tier Wedding &amp; Large Event Cakes:</strong> 3–5 days advance notice.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF8F0] text-[#B6843B]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#24140F]">
              Freshness &amp; Storage Care
            </h2>
            <p className="text-sm text-[#3B2118]/80 leading-relaxed">
              Keep whipped cream and fresh fruit cakes refrigerated until 20–30 minutes before
              cutting. Multi-tier cakes should be carried flat on a level surface and kept cool out
              of direct sunlight.
            </p>
          </div>
        </div>

        <div>
          <Link
            href="/shop"
            className="inline-flex items-center rounded-full bg-[#3B2118] px-7 py-3.5 text-sm font-semibold text-[#FFF8F0]"
          >
            Browse Cakes to Order
          </Link>
        </div>
      </div>
    </div>
  );
}
