/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { readCart, readProducts, saveCart } from "../../../data/products.js";

export const CartContext = createContext(null);

export function CartProvider({ products, children }) {
  const [cart, setCart] = useState(() => readCart(readProducts()));

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const items = useMemo(
    () =>
      cart.flatMap((entry) => {
        const product = products.find((item) => item.id === entry.id);
        return product ? [{ ...product, qty: entry.qty }] : [];
      }),
    [cart, products],
  );

  const count = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  );

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items],
  );

  const add = (product, quantity = 1) => {
    const amount = Math.max(1, Math.floor(Number(quantity) || 1));
    const stock = Number(product.stock);
    if (Number.isFinite(stock) && stock <= 0) return;
    const limit = Number.isFinite(stock) ? Math.min(50, stock) : 50;
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) =>
            item.id === product.id
              ? { ...item, qty: Math.min(item.qty + amount, limit) }
              : item,
          )
        : [...current, { id: product.id, qty: Math.min(amount, limit) }];
    });
  };

  const changeQuantity = (id, change) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, qty: Math.min(item.qty + change, 50) }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const remove = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const clear = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ items, count, total, add, changeQuantity, remove, clear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider.");
  }
  return context;
}
