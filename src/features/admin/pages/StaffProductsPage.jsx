import { formatCLP } from "../../../services/format.js";

export default function StaffProductsPage({ products, error, loading }) {
  return (
    <section className="container">
      <h1>Productos</h1>
      {loading && <p role="status">Cargando productos…</p>}
      {error && <p role="alert">{error}</p>}
      {products.map((product) => (
        <details key={product.id} className="card admin-card p-3 mb-2">
          <summary>
            {product.name} · {formatCLP(product.price)}
          </summary>
          <p className="my-2">{product.description}</p>
          <p className="mb-0">Stock disponible: {product.stock}</p>
        </details>
      ))}
    </section>
  );
}
