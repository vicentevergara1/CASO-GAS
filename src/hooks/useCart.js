import { useCallback, useEffect, useRef, useState } from "react";
import { readCart, saveCart } from "../data/cartStorage.js";
import { availableQuantity, permittedQuantity } from "../utils/stock.js";

export function useCart() {
  const [cart, setCart] = useState([]);
  const [cartReady, setCartReady] = useState(false);
  const restored = useRef(false);

  const restoreCart = useCallback((loadedProducts) => {
    if (!restored.current) {
      restored.current = true;
      setCart(readCart(loadedProducts));
      setCartReady(true);
      return;
    }
    setCart((current) => current.flatMap((item) => {
      const product = loadedProducts.find((candidate) => candidate.id === item.id);
      if (!product) return [];
      const qty = permittedQuantity(item.qty, product);
      return qty > 0 ? [{ id: item.id, qty }] : [];
    }));
  }, []);

  useEffect(() => {
    if (cartReady) saveCart(cart);
  }, [cart, cartReady]);


  function addToCart(product, quantity = 1) {
    const amount = permittedQuantity(quantity, product);
    const limit = availableQuantity(product);
    if (amount < 1) return;
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, qty: Math.min(limit, item.qty + amount) } : item)
        : [...current, { id: product.id, qty: amount }];
    });
  }

  function changeQuantity(id, change, product) {
    const limit = availableQuantity(product);
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, qty: Math.max(0, Math.min(limit, item.qty + change)) } : item)
      .filter((item) => item.qty > 0));
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  return { cart, restoreCart, addToCart, changeQuantity, removeFromCart, clearCart };
}
