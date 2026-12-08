import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../services/productService.js";
import { getCategories } from "../services/categoryService.js";

export function useCatalog(onProductsLoaded, enabled = true) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");

  const refreshProducts = useCallback(async () => {
    setProductsLoading(true);
    setProductsError("");
    try {
      const data = await getProducts();
      if (!Array.isArray(data)) throw new Error("El backend respondió con un catálogo inválido.");
      setProducts(data);
      onProductsLoaded(data);
      return data;
    } catch (reason) {
      setProductsError(reason.message || "No se pudo cargar el catálogo.");
      return null;
    } finally {
      setProductsLoading(false);
    }
  }, [onProductsLoaded]);

  useEffect(() => {
    if (!enabled) {
      setProducts([]);
      setCategories([]);
      return;
    }
    refreshProducts();
    getCategories()
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => setCategories([]));
  }, [refreshProducts, enabled]);

  return { products, categories, productsLoading, productsError, refreshProducts };
}
