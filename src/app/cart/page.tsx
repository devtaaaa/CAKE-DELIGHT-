"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Pencil,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Eye,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR, pricingConfig } from "@/data/pricing";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppOrderMessage, buildWhatsAppOrderUrl } from "@/lib/whatsapp";

export default function CartPage() {
  const {
    items,
    delivery,
    updateQuantity,
    removeItem,
    updateDelivery,
    subtotal,
    totalItemsCount,
    isHydrated,
  } = useCart();

  const [validationError, setValidationError] = useState("");
  const [showMessagePreview, setShowMessagePreview] = useState(false);
  const [orderSentToWhatsApp, setOrderSentToWhatsApp] = useState(false);

  const whatsappMessage = useMemo(
    () => buildWhatsAppOrderMessage(items, delivery),
    [items, delivery]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppOrderUrl(items, delivery),
    [items, delivery]
  );

  const handlePlaceOrderOnWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!delivery.customerName.trim()) {
      setValidationError("Please enter your name before placing the order.");
      return;
    }
    if (!delivery.phone.trim() || delivery.phone.replace(/\D/g, "").length < 10) {
      setValidationError("Please enter a valid 10-digit contact number.");
      return;
    }
    if (!delivery.address.trim()) {
      setValidationError("Please enter your Haridwar delivery address.");
      return;
    }
    if (!delivery.deliveryDate) {
      setValidationError("Please select your preferred delivery date.");
      return;
    }

    setValidationError("");
    setOrderSentToWhatsApp(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-[#3B2118]">
        Loading your Cake Bag...
      </div>
    );
  }

  return (
    <div className="bg-[#FFF8F0] min-h-screen py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B6843B]">
            WhatsApp Direct Checkout
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-5xl font-bold text-[#24140F]">
            Your Cake Cart ({totalItemsCount})
          </h1>
          <p className="mt-2 text-sm text-[#3B2118]/75">
            Review your customized eggless cakes, fill in your Haridwar delivery details, and send
            your complete order to Cake Delight on WhatsApp.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-12 text-center border border-[#3B2118]/10 shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5D9D5]/60 text-[#3B2118]">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#24140F]">
              Your Cake Cart is Empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#3B2118]/75">
              Browse our 100% eggless collection or design a bespoke cake with your favourite
              flavour, weight, and custom message.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/shop"
                className="rounded-full bg-[#3B2118] px-7 py-3 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F]"
              >
                Shop All Cakes
              </Link>
              <Link
                href="/custom-cakes"
                className="rounded-full border border-[#3B2118]/25 px-7 py-3 text-sm font-semibold text-[#3B2118]"
              >
                Customize Your Cake
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Cart Items List */}
            <div className="lg:col-span-7 space-y-4">
              {items.map((item) => {
                const c = item.customization;
                const addonsList = [
                  c.customTopper && "Custom Topper",
                  c.birthdayCandles && "Birthday Candles",
                  c.cakeKnife && "Cake Knife",
                  c.extraDecoration && "Extra Decoration",
                ].filter(Boolean) as string[];

                return (
                  <article
                    key={item.cartItemId}
                    className="rounded-3xl bg-white p-5 border border-[#3B2118]/10 shadow-xs"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="h-32 w-full sm:w-32 shrink-0 rounded-2xl object-cover border border-[#3B2118]/10"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h2 className="font-serif text-xl font-bold text-[#24140F]">
                              <Link
                                href={`/product/${item.slug}?edit=${item.cartItemId}`}
                                className="hover:text-[#B6843B]"
                              >
                                {item.productName}
                              </Link>
                            </h2>
                            <p className="text-xs font-medium text-[#B6843B] mt-0.5">
                              {c.flavourName} • {c.weight} LB • {c.tier}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.cartItemId)}
                            className="rounded-full p-2 text-[#3B2118]/50 hover:bg-red-50 hover:text-red-700 transition-colors"
                            aria-label={`Remove ${item.productName}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#3B2118]/80">
                          <p>
                            <strong>Occasion:</strong> {c.occasion}
                          </p>
                          <p>
                            <strong>Theme:</strong> {c.cakeTheme}
                          </p>
                          <p>
                            <strong>Colour &amp; Style:</strong> {c.cakeColour} ({c.decorationStyleLabel})
                          </p>
                          {c.cakeMessage && (
                            <p>
                              <strong>Message:</strong> “{c.cakeMessage}”
                            </p>
                          )}
                          {c.cakeName && (
                            <p>
                              <strong>Name on Cake:</strong> {c.cakeName}
                            </p>
                          )}
                          {addonsList.length > 0 && (
                            <p className="sm:col-span-2">
                              <strong>Add-ons:</strong> {addonsList.join(", ")}
                            </p>
                          )}
                          {c.photoReferenceName && (
                            <p className="sm:col-span-2">
                              <strong>Photo Ref:</strong> {c.photoReferenceName}
                            </p>
                          )}
                          {c.specialInstructions && (
                            <p className="sm:col-span-2">
                              <strong>Notes:</strong> {c.specialInstructions}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#3B2118]/10 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 rounded-full border border-[#3B2118]/20 bg-[#FFF8F0] px-2.5 py-1">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                                className="p-0.5 text-[#3B2118]"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-5 text-center text-xs font-bold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                                className="p-0.5 text-[#3B2118]"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <Link
                              href={`/product/${item.slug}?edit=${item.cartItemId}`}
                              className="inline-flex items-center gap-1 rounded-full bg-[#FFF8F0] px-3 py-1.5 text-xs font-semibold text-[#3B2118] border border-[#3B2118]/12 hover:border-[#D5A45B]"
                            >
                              <Pencil className="h-3 w-3 text-[#B6843B]" />
                              Edit Customization
                            </Link>
                          </div>

                          <div className="text-right">
                            <span className="block text-[10px] text-[#3B2118]/60">
                              {formatINR(item.unitPrice)} each
                            </span>
                            <span className="font-serif text-xl font-bold text-[#24140F]">
                              {formatINR(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              <div className="pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B2118] underline underline-offset-4 hover:text-[#D5A45B]"
                >
                  + Add another cake to this order
                </Link>
              </div>
            </div>

            {/* RIGHT: Delivery Details + Place Order on WhatsApp */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handlePlaceOrderOnWhatsApp}
                className="rounded-[2rem] bg-white p-6 sm:p-7 border border-[#3B2118]/12 shadow-luxury space-y-5"
              >
                <h2 className="font-serif text-2xl font-bold text-[#24140F]">
                  Delivery &amp; WhatsApp Order
                </h2>

                <div className="space-y-3.5">
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-[#3B2118]">Full Name *</span>
                    <input
                      type="text"
                      required
                      value={delivery.customerName}
                      onChange={(e) => updateDelivery({ customerName: e.target.value })}
                      placeholder="Your name"
                      className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-[#3B2118]">
                      Phone / WhatsApp Number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={delivery.phone}
                      onChange={(e) => updateDelivery({ phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-[#3B2118]">
                      Delivery Address (Haridwar) *
                    </span>
                    <textarea
                      rows={2}
                      required
                      value={delivery.address}
                      onChange={(e) => updateDelivery({ address: e.target.value })}
                      placeholder="Complete address with sector/colony and landmark"
                      className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-[#3B2118]">Delivery Date *</span>
                      <input
                        type="date"
                        required
                        value={delivery.deliveryDate}
                        onChange={(e) => updateDelivery({ deliveryDate: e.target.value })}
                        className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-[#3B2118]">
                        Preferred Time Slot
                      </span>
                      <select
                        value={delivery.preferredTime}
                        onChange={(e) => updateDelivery({ preferredTime: e.target.value })}
                        className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3 py-2.5 text-sm"
                      >
                        {siteConfig.deliveryTimeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-[#3B2118]">
                      Additional Instructions (Optional)
                    </span>
                    <input
                      type="text"
                      value={delivery.additionalNotes}
                      onChange={(e) => updateDelivery({ additionalNotes: e.target.value })}
                      placeholder="Call on arrival, surprise delivery note..."
                      className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                    />
                  </label>
                </div>

                {/* Totals */}
                <div className="border-t border-[#3B2118]/12 pt-4 space-y-1.5">
                  <div className="flex justify-between text-sm text-[#3B2118]/80">
                    <span>Cakes Subtotal ({totalItemsCount} items)</span>
                    <span className="font-semibold text-[#24140F]">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2">
                    <span className="font-serif text-lg font-bold text-[#24140F]">
                      Estimated Total
                    </span>
                    <span className="font-serif text-3xl font-bold text-[#24140F]">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#3B2118]/65">
                    {pricingConfig.isPlaceholderNotice}
                  </p>
                </div>

                {validationError && (
                  <div className="flex items-start gap-2 rounded-2xl bg-red-50 p-3 text-xs text-red-800 border border-red-200">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{validationError}</span>
                  </div>
                )}

                {orderSentToWhatsApp && (
                  <div className="flex items-start gap-2 rounded-2xl bg-[#FFF8F0] p-3.5 text-xs text-[#24140F] border border-[#D5A45B]/50">
                    <CheckCircle2 className="h-4 w-4 text-[#B6843B] shrink-0 mt-0.5" />
                    <span>
                      WhatsApp order draft opened! Please send the message in WhatsApp.{" "}
                      <strong>
                        Your order is confirmed only after Cake Delight verifies availability and
                        confirms your slot in chat.
                      </strong>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2118] px-6 py-4 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F] shadow-lg transition-all cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5 text-[#D5A45B]" />
                  Place Order on WhatsApp
                </button>

                <button
                  type="button"
                  onClick={() => setShowMessagePreview((v) => !v)}
                  className="flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-[#3B2118]/75 hover:text-[#24140F]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {showMessagePreview ? "Hide WhatsApp Message Preview" : "Preview WhatsApp Order Message"}
                </button>

                {showMessagePreview && (
                  <pre className="whitespace-pre-wrap rounded-2xl bg-[#FFF8F0] p-4 text-[11px] font-mono text-[#24140F] border border-[#3B2118]/12 max-h-64 overflow-y-auto">
                    {whatsappMessage}
                  </pre>
                )}

                <p className="text-center text-[11px] text-[#3B2118]/65">
                  Order confirmation happens directly through Cake Delight on WhatsApp.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
