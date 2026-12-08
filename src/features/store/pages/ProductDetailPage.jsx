import { Link, useOutletContext, useParams } from "react-router-dom";
import { productImageSource } from "../../../data/productImages.js";
import { formatCLP } from "../../../services/format.js";
import Icon from "../../../shared/components/Icon.jsx";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, loading, error, onRetry, add } = useOutletContext();
  const product = products.find((entry) => entry.id === id);

  if (loading) {
    return (
      <section className="section">
        <div className="container empty-state" role="status">
          <span className="spinner-border text-primary" aria-hidden="true" />
          <h1 className="h3">Cargando producto</h1>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section">
        <div className="container">
          <div className="alert alert-danger" role="alert">
            <h1 className="h4">No pudimos cargar el producto</h1>
            <p>{error}</p>
            {onRetry ? (
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={onRetry}
              >
                Reintentar
              </button>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1>Producto no encontrado</h1>
            <p>El producto que buscas no existe o dejó de estar disponible.</p>
            <Link className="btn btn-primary" to="/productos">
              Ver catálogo
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <Link className="btn btn-link px-0" to="/productos">
          ← Volver al catálogo
        </Link>
        <div className="row g-4 g-lg-5 align-items-start">
          <div className="col-12 col-lg-6">
            <img
              className="img-fluid rounded-4 border bg-white w-100"
              src={productImageSource(product.image)}
              alt={product.name}
            />
          </div>
          <div className="col-12 col-lg-6">
            <span className="section-eyebrow">{product.category}</span>
            <h1 className="section-title">{product.name}</h1>
            <p className="display-6 fw-bold text-primary">
              {formatCLP(product.price)}
            </p>
            <p>
              {product.description || "Producto disponible en Gas El Volcán."}
            </p>
            <p className="text-secondary">
              Stock disponible: <strong>{product.stock}</strong>
              {product.stock <= product.criticalStock ? " · Stock crítico" : ""}
            </p>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              disabled={product.stock <= 0}
              onClick={() => add(product)}
            >
              <Icon name="cart" />
              {product.stock > 0 ? "Agregar al carrito" : "Sin stock"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
