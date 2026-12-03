"use client";

import React, { useState } from "react";
import { MapPin, MessageCircle, Instagram, Clock, Send } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState("Birthday Celebration");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const composed = [
      "Hello Cake Delight!",
      "",
      "I have an enquiry:",
      `- Name: ${name || "Not provided"}`,
      `- Phone: ${phone || "Not provided"}`,
      `- Occasion: ${occasion}`,
      `- Message: ${message || "Would like to discuss a custom eggless cake."}`,
    ].join("\n");

    const url = buildGeneralWhatsAppUrl(composed);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#FFF8F0] py-12 sm:py-16 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
            Get in Touch
          </p>
          <h1 className="mt-1.5 font-serif text-4xl sm:text-5xl font-bold text-[#24140F]">
            Contact Cake Delight
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#3B2118]/80">
            Have a custom design photo, wedding tier enquiry, or same-week celebration in Haridwar?
            Reach out directly on WhatsApp or send us your enquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="rounded-2xl bg-[#FFF8F0] p-3 text-[#B6843B] border border-[#3B2118]/10">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#24140F]">Location</h2>
                  <p className="text-sm text-[#3B2118]/80 mt-0.5">{siteConfig.location}</p>
                  <p className="text-xs text-[#3B2118]/65 mt-1">
                    Serving {siteConfig.serviceAreas.join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-2xl bg-[#FFF8F0] p-3 text-[#B6843B] border border-[#3B2118]/10">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-serif text-xl font-bold text-[#24140F]">WhatsApp Orders</h2>
                  <p className="text-xs text-[#3B2118]/75 mt-0.5 break-all">
                    {siteConfig.whatsappNumberPlaceholder}
                  </p>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B2118] underline underline-offset-4 hover:text-[#D5A45B]"
                  >
                    Start WhatsApp Chat →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-2xl bg-[#FFF8F0] p-3 text-[#B6843B] border border-[#3B2118]/10">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#24140F]">Instagram</h2>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#3B2118]/80 hover:text-[#D5A45B]"
                  >
                    {siteConfig.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-2xl bg-[#FFF8F0] p-3 text-[#B6843B] border border-[#3B2118]/10">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#24140F]">Order Hours</h2>
                  <p className="text-sm text-[#3B2118]/80 mt-0.5">{siteConfig.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white p-6 sm:p-8 border border-[#3B2118]/10 shadow-luxury space-y-5"
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#24140F]">
                Send a Custom Cake Enquiry
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[#3B2118]">Your Name *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-4 py-3 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[#3B2118]">Phone Number *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-4 py-3 text-sm"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#3B2118]">Occasion</span>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-4 py-3 text-sm"
                >
                  <option>Birthday Celebration</option>
                  <option>Anniversary</option>
                  <option>Wedding / Engagement</option>
                  <option>Kids Theme Cake</option>
                  <option>Festival / Bhog Offering</option>
                  <option>Office / Corporate Event</option>
                  <option>Other Celebration</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#3B2118]">
                  Tell Us About Your Cake Idea *
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred flavour, weight (LB), celebration date, or design theme..."
                  className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-4 py-3 text-sm"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3B2118] px-8 py-3.5 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F] transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4 text-[#D5A45B]" />
                Send Enquiry via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
