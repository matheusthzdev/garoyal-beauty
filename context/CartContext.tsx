"use client";
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

interface Product {
  id: string;
  name: string;
  price: string;
  flavor?: string;
  desc?: string;
  src?: string;
  images?: string[];
  stock: number;
  category: string;
  collectionId?: string;
  modelId?: string;
  full_desc?: string;
  benefits?: string;
  usage?: string;
  ingredients?: string;
}

interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  expiresAt: string;
  active: boolean;
  scope: "site" | "page" | "product";
  scopeValue: string;
}

interface CouponResult {
  success: boolean;
  message: string;
}

interface CartContextType {
  cart: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  totalItems: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  // Coupon system
  appliedCoupon: Coupon | null;
  discountAmount: number;
  finalTotal: number;
  applyCoupon: (code: string) => Promise<CouponResult>;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Parse "R$ 69,95" → 69.95
function parsePrice(priceStr: string): number {
  if (!priceStr) return 0;
  const clean = priceStr.replace(/[^\d,]/g, "").replace(",", ".");
  const parsed = parseFloat(clean);
  return isNaN(parsed) ? 0 : parsed;
}

// Compute which cart items are eligible for the coupon
function computeDiscount(cart: CartItem[], coupon: Coupon | null): number {
  if (!coupon) return 0;

  let eligibleAmount = 0;
  cart.forEach((item) => {
    let eligible = false;
    if (coupon.scope === "site") {
      eligible = true;
    } else if (coupon.scope === "page") {
      eligible = item.product.category === coupon.scopeValue;
    } else if (coupon.scope === "product") {
      eligible = item.product.id === coupon.scopeValue;
    }
    if (eligible) {
      eligibleAmount += parsePrice(item.product.price) * item.quantity;
    }
  });

  return parseFloat((eligibleAmount * (coupon.discount / 100)).toFixed(2));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Load cart from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("garoyal_cart");
    if (saved) {
      try { setCart(JSON.parse(saved)); } catch (e) { console.error("Erro ao carregar carrinho", e); }
    }
  }, []);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem("garoyal_cart", JSON.stringify(cart));
  }, [cart]);

  const addItem = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [...prev, { id: product.id, product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (id: string) => setCart((prev) => prev.filter((item) => item.id !== id));

  const updateQuantity = (id: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, Math.min(quantity, item.product.stock)) }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + parsePrice(item.product.price) * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const discountAmount = computeDiscount(cart, appliedCoupon);
  const finalTotal = Math.max(0, total - discountAmount);

  // ── COUPON VALIDATION ──
  const applyCoupon = useCallback(async (code: string): Promise<CouponResult> => {
    if (!code.trim()) return { success: false, message: "Digite um código de cupom." };
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      const coupons: Coupon[] = data.coupons || [];

      const coupon = coupons.find(
        (c) => c.code.toUpperCase() === code.trim().toUpperCase()
      );

      if (!coupon) return { success: false, message: "Cupom não encontrado." };
      if (!coupon.active) return { success: false, message: "Este cupom está inativo." };
      if (new Date(coupon.expiresAt) < new Date()) return { success: false, message: "Este cupom já expirou." };

      // Check if coupon applies to any item in the cart
      if (coupon.scope !== "site" && cart.length > 0) {
        const hasEligible = cart.some((item) => {
          if (coupon.scope === "page") return item.product.category === coupon.scopeValue;
          if (coupon.scope === "product") return item.product.id === coupon.scopeValue;
          return false;
        });
        if (!hasEligible) {
          return { success: false, message: "Este cupom não se aplica aos itens do seu carrinho." };
        }
      }

      setAppliedCoupon(coupon);
      return { success: true, message: `${coupon.discount}% de desconto aplicado!` };
    } catch (e) {
      return { success: false, message: "Erro ao validar o cupom. Tente novamente." };
    }
  }, [cart]);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart, addItem, removeItem, updateQuantity, clearCart,
        total, totalItems, isCartOpen, setIsCartOpen,
        appliedCoupon, discountAmount, finalTotal,
        applyCoupon, removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
