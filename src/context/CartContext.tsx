"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CartItem, DeliveryDetails } from "@/lib/whatsapp";

interface CartContextValue {
  items: CartItem[];
  delivery: DeliveryDetails;
  isDrawerOpen: boolean;
  isHydrated: boolean;
  totalItemsCount: number;
  subtotal: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "cartItemId">) => string;
  updateItem: (cartItemId: string, updated: Omit<CartItem, "cartItemId">) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
  updateDelivery: (patch: Partial<DeliveryDetails>) => void;
  getCartItemById: (cartItemId: string) => CartItem | undefined;
}

const CART_STORAGE_KEY = "cake_delight_cart_v1";
const DELIVERY_STORAGE_KEY = "cake_delight_delivery_v1";

const DEFAULT_DELIVERY: DeliveryDetails = {
  customerName: "",
  phone: "",
  address: "",
  deliveryDate: "",
  preferredTime: "Evening (4:00 PM – 7:00 PM)",
  additionalNotes: "",
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [delivery, setDelivery] = useState<DeliveryDetails>(DEFAULT_DELIVERY);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const savedDelivery = localStorage.getItem(DELIVERY_STORAGE_KEY);
      if (savedDelivery) {
        const parsedDel = JSON.parse(savedDelivery);
        if (parsedDel && typeof parsedDel === "object") {
          setDelivery((prev) => ({ ...prev, ...parsedDel }));
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(DELIVERY_STORAGE_KEY, JSON.stringify(delivery));
    } catch {
      // Ignore quota errors
    }
  }, [delivery, isHydrated]);

  const addItem = (item: Omit<CartItem, "cartItemId">): string => {
    const id = `cd-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setItems((prev) => [...prev, { ...item, cartItemId: id }]);
    setIsDrawerOpen(true);
    return id;
  };

  const updateItem = (cartItemId: string, updated: Omit<CartItem, "cartItemId">) => {
    setItems((prev) =>
      prev.map((it) => (it.cartItemId === cartItemId ? { ...updated, cartItemId } : it))
    );
    setIsDrawerOpen(true);
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(cartItemId);
      return;
    }
    setItems((prev) =>
      prev.map((it) => (it.cartItemId === cartItemId ? { ...it, quantity } : it))
    );
  };

  const removeItem = (cartItemId: string) => {
    setItems((prev) => prev.filter((it) => it.cartItemId !== cartItemId));
  };

  const clearCart = () => setItems([]);

  const updateDelivery = (patch: Partial<DeliveryDetails>) => {
    setDelivery((prev) => ({ ...prev, ...patch }));
  };

  const getCartItemById = (cartItemId: string) =>
    items.find((it) => it.cartItemId === cartItemId);

  const totalItemsCount = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        delivery,
        isDrawerOpen,
        isHydrated,
        totalItemsCount,
        subtotal,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateItem,
        updateQuantity,
        removeItem,
        clearCart,
        updateDelivery,
        getCartItemById,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
