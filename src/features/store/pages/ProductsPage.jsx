import { useOutletContext } from "react-router-dom";
import ProductCatalog from "../components/ProductCatalog.jsx";

export default function ProductsPage() {
  const { products, loading, error, onRetry, add } = useOutletContext();

  return (
    <ProductCatalog
      products={products}
      loading={loading}
      error={error}
      onRetry={onRetry}
      onAdd={add}
    />
  );
}
