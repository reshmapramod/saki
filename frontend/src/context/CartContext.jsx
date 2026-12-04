import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const CART_STORAGE_KEY = 'saki_guest_cart';
const MAX_PER_ITEM = 10;
const DELIVERY_FEE = 40;
const FREE_DELIVERY_THRESHOLD = 499;

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function addItem(product, qty = 1) {
    const stock = Number(product.stock_quantity || 0);
    if (stock <= 0) return;

    const maxAllowed = Math.min(stock, MAX_PER_ITEM);
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        const nextQty = Math.min(existing.quantity + qty, maxAllowed);
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: nextQty } : item));
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          brand_name: product.brand_name || '',
          pack_size: product.pack_size,
          mrp: Number(product.mrp),
          selling_price: Number(product.selling_price ?? product.discount_price ?? product.mrp),
          stock_quantity: stock,
          image_url: product.image_url || null,
          quantity: Math.min(qty, maxAllowed),
        },
      ];
    });
  }

  function updateQuantity(productId, nextQty) {
    if (nextQty <= 0) {
      removeItem(productId);
      return;
    }

    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;
        const maxAllowed = Math.min(Number(item.stock_quantity || MAX_PER_ITEM), MAX_PER_ITEM);
        return { ...item, quantity: Math.min(nextQty, maxAllowed) };
      })
    );
  }

  function removeItem(productId) {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setItems([]);
  }

  const summary = useMemo(() => {
    const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const mrpTotal = items.reduce((acc, item) => acc + item.mrp * item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + item.selling_price * item.quantity, 0);
    const totalSavings = Math.max(0, mrpTotal - subtotal);
    const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const grandTotal = subtotal + deliveryFee;
    const amountForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

    return {
      totalCount,
      mrpTotal,
      subtotal,
      totalSavings,
      deliveryFee,
      grandTotal,
      amountForFreeDelivery,
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        ...summary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
