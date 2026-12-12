import { useEffect, useMemo, useState } from 'react';
import { CartContext } from './cartContext.js';

const STORAGE_KEY = 'saki_cart_v1';
const MAX_QTY = 10;

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

const round3 = (n) => Math.round(n * 1000) / 1000;
const clamp = (p, qty) => round3(Math.max(p.qtyStep, Math.min(qty, p.stockQty, MAX_QTY)));

// Keep only what the cart needs to display
const snapshot = (p) => ({
  id: p.id, name: p.name, packSize: p.packSize, unit: p.unit, qtyStep: p.qtyStep,
  mrp: p.mrp, sellingPrice: p.sellingPrice, stockQty: p.stockQty, imageUrl: p.imageUrl,
});

export default function CartProvider({ children }) {
  const [items, setItems] = useState(load);

  // Saved on every change, so a page refresh keeps the cart
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage full or blocked: ignore */
    }
  }, [items]);

  const value = useMemo(() => {
    const addItem = (product, qty = product.qtyStep) =>
      setItems((cur) => {
        const found = cur.find((i) => i.product.id === product.id);
        if (found) {
          return cur.map((i) =>
            i.product.id === product.id ? { ...i, quantity: clamp(i.product, i.quantity + qty) } : i
          );
        }
        return [...cur, { product: snapshot(product), quantity: clamp(product, qty) }];
      });

    const updateQuantity = (id, qty) =>
      setItems((cur) => cur.map((i) => (i.product.id === id ? { ...i, quantity: clamp(i.product, qty) } : i)));

    const removeItem = (id) => setItems((cur) => cur.filter((i) => i.product.id !== id));
    const clearCart = () => setItems([]);

    const subtotal = items.reduce((s, i) => s + i.product.sellingPrice * i.quantity, 0);
    const mrpTotal = items.reduce((s, i) => s + i.product.mrp * i.quantity, 0);

    return {
      items, addItem, updateQuantity, removeItem, clearCart,
      lineCount: items.length,
      subtotal: Math.round(subtotal * 100) / 100,
      savings: Math.round((mrpTotal - subtotal) * 100) / 100,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
