import { useState } from "react";
import { productImageSource } from "../../../data/productImages.js";
import { formatCLP } from "../../../services/format.js";
import Icon from "../../../shared/components/Icon.jsx";

const PAGE_SIZE = 8;

export default function AdminProductList({
  products,
  items,
  filter,
  onFilterChange,
  onClearFilter,
  onEdit,
  onRemove,
}) {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = items.slice(start, start + PAGE_SIZE);

  const changeFilter = (value) => {
    setPage(1);
    onFilterChange(value);
  };

  const clearFilter = () => {
    setPage(1);
    onClearFilter();
  };

  return (
    <section
      className="card admin-card admin-list-card"
      aria-labelledby="admin-list-title"
    >
      <div className="card-body">
        <div className="admin-list-toolbar">
          <div>
            <span className="section-eyebrow">Catálogo</span>
            <h2 id="admin-list-title">Productos ({products.length})</h2>
          </div>
          <div className="admin-list-search">
            <label htmlFor="admin-list-filter" className="visually-hidden">
              Buscar productos para administrar
            </label>
            <div className="input-with-icon">
              <Icon name="search" />
              <input
                id="admin-list-filter"
                type="search"
                className="form-control"
                placeholder="Buscar producto..."
                value={filter}
                onChange={(event) => changeFilter(event.target.value)}
              />
            </div>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="admin-empty">
            <Icon name="search" size={26} />
            <p>
              {filter
                ? "No hay productos que coincidan con la búsqueda."
                : "No hay productos en el catálogo."}
            </p>
            {filter && (
              <button
                type="button"
                className="btn btn-sm btn-outline-primary"
                onClick={clearFilter}
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="admin-table-wrap">
              <table className="table admin-table align-middle mb-0">
                <caption className="visually-hidden">
                  Productos del catálogo con acciones de edición y eliminación
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Producto</th>
                    <th scope="col">Categoría</th>
                    <th scope="col">Precio</th>
                    <th scope="col">Stock</th>
                    <th scope="col">Estado</th>
                    <th scope="col" className="text-end">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pageItems.map((product) => (
                    <tr key={product.id}>
                      <td data-label="Producto">
                        <div className="admin-product-cell">
                          <img src={productImageSource(product.image)} alt="" />
                          <strong>{product.name}</strong>
                        </div>
                      </td>
                      <td data-label="Categoría">{product.category}</td>
                      <td data-label="Precio">{formatCLP(product.price)}</td>
                      <td data-label="Stock">
                        {product.stock ?? 100}
                        {product.stock <= product.criticalStock && (
                          <span className="badge text-bg-warning ms-1">
                            Stock crítico
                          </span>
                        )}
                      </td>
                      <td data-label="Estado">
                        {product.featured ? (
                          <span className="badge text-bg-info">Destacado</span>
                        ) : (
                          <span className="text-secondary">Normal</span>
                        )}
                      </td>
                      <td data-label="Acciones">
                        <div className="admin-table-actions">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => onEdit(product)}
                          >
                            <Icon name="edit" size={16} />
                            Editar
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => onRemove(product)}
                          >
                            <Icon name="trash" size={16} />
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="admin-pagination">
              <span className="text-secondary" aria-live="polite">
                Página {currentPage} de {pageCount} · {items.length} productos
              </span>
              <div className="d-flex gap-2">
                <button
                  id="admin-prev-page"
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  disabled={currentPage === 1}
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                >
                  Anterior
                </button>
                <button
                  id="admin-next-page"
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  disabled={currentPage === pageCount}
                  onClick={() =>
                    setPage((value) => Math.min(pageCount, value + 1))
                  }
                >
                  Siguiente
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
