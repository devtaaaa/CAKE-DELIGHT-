"use client";

import React from "react";
import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, Pencil, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/pricing";

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, subtotal, totalItemsCount } =
    useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#24140F]/50 backdrop-blur-xs transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart Drawer"
    >
      <div className="fixed inset-0" onClick={closeDrawer} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFF8F0] shadow-2xl border-l border-[#3B2118]/10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#3B2118]/10 px-5 py-4 bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#D5A45B]" />
            <h2 className="font-serif text-xl font-semibold text-[#24140F]">
              Your Cake Bag ({totalItemsCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-full p-2 text-[#3B2118] hover:bg-[#F5D9D5]/50 transition-colors"
            aria-label="Close cart drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5D9D5]/60 text-[#3B2118]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="font-serif text-2xl text-[#24140F] mb-1">Your bag is waiting</p>
              <p className="text-sm text-[#3B2118]/75 max-w-xs mb-6">
                Explore our 100% eggless homemade cakes and personalize one for your next celebration.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="rounded-full bg-[#3B2118] px-6 py-3 text-sm font-medium text-[#FFF8F0] hover:bg-[#24140F] transition-colors"
              >
                Explore Our Cakes
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <article
                key={item.cartItemId}
                className="rounded-2xl bg-white p-3.5 shadow-sm border border-[#3B2118]/8"
              >
                <div className="flex gap-3.5">
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover border border-[#3B2118]/10"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base font-semibold text-[#24140F] leading-tight">
                        {item.productName}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartItemId)}
                        className="text-[#3B2118]/45 hover:text-red-700 p-1 transition-colors"
                        aria-label={`Remove ${item.productName}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-[#3B2118]/75">
                      {item.customization.flavourName} • {item.customization.weight} LB •{" "}
                      {item.customization.tier}
                    </p>
                    {item.customization.cakeMessage && (
                      <p className="mt-1 text-xs text-[#3B2118]/80 italic truncate">
                        “{item.customization.cakeMessage}”
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-[#3B2118]/15 bg-[#FFF8F0] px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-1 text-[#3B2118] hover:text-[#D5A45B]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-semibold text-[#24140F]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-1 text-[#3B2118] hover:text-[#D5A45B]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <Link
                          href={`/product/${item.slug}?edit=${item.cartItemId}`}
                          onClick={closeDrawer}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#3B2118]/80 hover:text-[#D5A45B]"
                        >
                          <Pencil className="h-3 w-3" /> Edit
                        </Link>
                        <span className="text-sm font-semibold text-[#24140F]">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#3B2118]/10 bg-white px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#3B2118]/75">Estimated Total</span>
              <span className="font-serif text-2xl font-semibold text-[#24140F]">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#3B2118]/65">
              Final availability & custom order confirmation happen directly with Cake Delight on WhatsApp.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="flex items-center justify-center rounded-full border border-[#3B2118]/25 px-4 py-3 text-xs font-semibold text-[#3B2118] hover:bg-[#FFF8F0] transition-colors"
              >
                Add More Cakes
              </Link>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#3B2118] px-4 py-3 text-xs font-semibold text-[#FFF8F0] hover:bg-[#24140F] transition-colors shadow-md"
              >
                <MessageCircle className="h-4 w-4 text-[#D5A45B]" />
                Review & Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
