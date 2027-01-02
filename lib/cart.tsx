"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { Product } from "./data";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  sku: string;
  subscription: boolean;
};

type AddItemOptions = {
  subscription?: boolean;
};

type CartContextType = {
  items: CartItem[];
  addItem: (product: Product, options?: AddItemOptions) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

function makeId(slug: string, subscription: boolean): string {
  return `${slug}:${subscription ? "sub" : "one"}`;
}

function normalizeItem(item: Partial<CartItem> & { slug: string; name: string; price: number; quantity: number; sku: string }): CartItem {
  const subscription = Boolean(item.subscription);
  return {
    id: item.id ?? makeId(item.slug, subscription),
    slug: item.slug,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    sku: item.sku,
    subscription,
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("nava-cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed.map((item: CartItem) => normalizeItem(item)));
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("nava-cart", JSON.stringify(items));
    } catch {}
  }, [items, mounted]);

  const addItem = (product: Product, options?: AddItemOptions) => {
    const subscription = Boolean(options?.subscription && product.subscriptionPrice < product.retailPrice);
    const id = makeId(product.slug, subscription);
    const price = subscription ? product.subscriptionPrice : product.retailPrice;

    setItems((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id,
          slug: product.slug,
          name: product.customerName,
          price,
          quantity: 1,
          sku: product.sku,
          subscription,
        },
      ];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, total, count }}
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
