"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PRODUCTS, type Product } from "@/src/data/products";

const CART_STORAGE_KEY = "dry-bloom-cart";

export type CartItem = {
  id: string;
  name: string;
  weight: string;
  price: number;
  stock: number;
  image: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  isReady: boolean;
  cartCount: number;
  subtotal: number;
  addToCart: (product: Product) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const PRODUCT_BY_ID = new Map<string, Product>(
  PRODUCTS.map((product) => [product.id, product])
);

function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const sanitized = new Map<string, CartItem>();

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") {
      continue;
    }

    const record = entry as Record<string, unknown>;
    if (typeof record.id !== "string") {
      continue;
    }

    const product = PRODUCT_BY_ID.get(record.id);
    if (!product || !product.available || product.stock <= 0) {
      continue;
    }

    const rawQty =
      typeof record.quantity === "number" && Number.isFinite(record.quantity)
        ? Math.floor(record.quantity)
        : 0;

    if (rawQty <= 0) {
      continue;
    }

    const existingQty = sanitized.get(product.id)?.quantity ?? 0;
    const clampedQty = Math.min(existingQty + rawQty, product.stock);

    sanitized.set(product.id, {
      id: product.id,
      name: product.name,
      weight: product.weight,
      price: product.price,
      stock: product.stock,
      image: product.image,
      quantity: clampedQty,
    });
  }

  return Array.from(sanitized.values());
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        setItems(sanitizeStoredCart(parsed));
      }
    } catch {
      // Ignore malformed localStorage data and start with an empty cart.
      setItems([]);
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-mode write errors.
    }
  }, [items, isReady]);

  const addToCart = useCallback((product: Product) => {
    if (!product.available || product.stock <= 0) {
      return;
    }

    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          return prev;
        }
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                name: product.name,
                weight: product.weight,
                price: product.price,
                stock: product.stock,
                image: product.image,
                quantity: Math.min(item.quantity + 1, product.stock),
              }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          weight: product.weight,
          price: product.price,
          stock: product.stock,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (!Number.isFinite(quantity)) {
      return;
    }

    const requestedQty = Math.floor(quantity);

    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) {
          return item;
        }
        const catalogProduct = PRODUCT_BY_ID.get(id);
        const maxStock = catalogProduct ? catalogProduct.stock : item.stock;
        if (maxStock <= 0) {
          return item;
        }
        const clampedQty = Math.max(1, Math.min(requestedQty, maxStock));
        return {
          ...item,
          stock: maxStock,
          quantity: clampedQty,
        };
      })
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isReady,
      cartCount,
      subtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      isReady,
      cartCount,
      subtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
