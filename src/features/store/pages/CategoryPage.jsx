import { Link, useOutletContext, useParams } from "react-router-dom";
import ProductCatalog from "../components/ProductCatalog.jsx";

export default function CategoryPage() {
  const { slug } = useParams();
  const { products, loading, error, onRetry, add } = useOutletContext();
  const filtered = products.filter(
    (product) => product.categoryAnchor === slug,
  );
  const category = filtered[0]?.category ?? slug;

  return (
    <>
      <div className="container pt-4">
        <Link className="btn btn-link px-0" to="/productos">
          ← Volver al catálogo
        </Link>
        <span className="section-eyebrow d-block">Categoría</span>
        <h1 className="section-title">{category}</h1>
      </div>
      <ProductCatalog
        products={filtered}
        loading={loading}
        error={error}
        onRetry={onRetry}
        onAdd={add}
      />
    </>
  );
}
