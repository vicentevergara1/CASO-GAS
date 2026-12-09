import {
  isUploadedImage,
  productImageSource,
} from "../../../data/productImages.js";
import FieldError from "../../../shared/components/FieldError.jsx";
import Icon from "../../../shared/components/Icon.jsx";
import { PRODUCT_CATEGORIES } from "../lib/productValidation.js";

const IMAGES = [
  "5kg.png",
  "11kg.png",
  "15kg.png",
  "45kg.png",
  "1.5m.webp",
  "3m.webp",
  "abrazadera.webp",
  "kit.jpeg",
  "regulador-estandar.png",
  "regulador-alta-presion.png",
  "regulador-dual.png",
  "porta-cilindro.jpg",
  "tapa-protectora.webp",
  "detector.jpg",
];

export default function AdminProductForm({
  form,
  editingId,
  uploading,
  saving = false,
  errors = {},
  realCatalog = false,
  photoInput,
  onChange,
  onImageChange,
  onUpload,
  onSubmit,
  onReset,
}) {
  const busy = uploading || saving;

  return (
    <form
      id="admin-form"
      onSubmit={onSubmit}
      className="card admin-card admin-form"
      noValidate
    >
      <div className="card-body">
        <div className="admin-card-heading">
          <div>
            <span className="section-eyebrow">
              {editingId ? "Edición" : "Nuevo producto"}
            </span>
            <h2>{editingId ? "Editar producto" : "Agregar producto"}</h2>
          </div>
          {editingId && <span className="badge text-bg-primary">Editando</span>}
        </div>

        {realCatalog && (
          <div className="mb-3">
            <label className="form-label" htmlFor="admin-code">
              Código del producto
            </label>
            <input
              id="admin-code"
              className="form-control"
              required
              minLength={3}
              maxLength={50}
              value={form.code ?? ""}
              onChange={(event) => onChange("code", event.target.value)}
              aria-invalid={Boolean(errors.code)}
              aria-describedby="admin-code-error"
            />
            <FieldError id="admin-code-error" message={errors.code} />
          </div>
        )}
        <div className="mb-3">
          <label className="form-label" htmlFor="admin-name">
            Nombre
          </label>
          <input
            required
            id="admin-name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            maxLength="100"
            value={form.name}
            onChange={(event) => onChange("name", event.target.value)}
            placeholder="Ej: Cilindro Gas 15 Kg"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "admin-name-error" : undefined}
          />
          <FieldError id="admin-name-error" message={errors.name} />
        </div>

        <div className="row g-3 mb-3">
          <div className="col-12 col-sm-6">
            <label className="form-label" htmlFor="admin-category">
              Categoría
            </label>
            <select
              id="admin-category"
              className={`form-select ${errors.category ? "is-invalid" : ""}`}
              value={form.category}
              onChange={(event) => onChange("category", event.target.value)}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={
                errors.category ? "admin-category-error" : undefined
              }
            >
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
            <FieldError id="admin-category-error" message={errors.category} />
          </div>
          <div className="col-12 col-sm-6">
            <label className="form-label" htmlFor="admin-price">
              Precio ($ CLP)
            </label>
            <input
              required
              id="admin-price"
              className={`form-control ${errors.price ? "is-invalid" : ""}`}
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(event) => onChange("price", event.target.value)}
              placeholder="15000.50"
              aria-invalid={Boolean(errors.price)}
              aria-describedby={errors.price ? "admin-price-error" : undefined}
            />
            <FieldError id="admin-price-error" message={errors.price} />
          </div>
        </div>

        <div className="row g-3 mb-3">
          <div className="col-12 col-sm-6">
            <label className="form-label" htmlFor="admin-stock">
              Stock
            </label>
            <input
              required
              id="admin-stock"
              className={`form-control ${errors.stock ? "is-invalid" : ""}`}
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={(event) => onChange("stock", event.target.value)}
              placeholder="100"
              aria-invalid={Boolean(errors.stock)}
              aria-describedby={errors.stock ? "admin-stock-error" : undefined}
            />
            <FieldError id="admin-stock-error" message={errors.stock} />
          </div>
          <div className="col-12 col-sm-6 d-flex align-items-end">
            <label className="form-check admin-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                checked={form.featured}
                onChange={(event) => onChange("featured", event.target.checked)}
              />
              <span className="form-check-label">Producto destacado</span>
            </label>
          </div>
        </div>

        {realCatalog && (
          <div className="mb-3">
            <label className="form-label" htmlFor="admin-critical-stock">
              Stock crítico
            </label>
            <input
              id="admin-critical-stock"
              type="number"
              min="0"
              step="1"
              className="form-control"
              value={form.criticalStock ?? ""}
              onChange={(event) =>
                onChange("criticalStock", event.target.value)
              }
              aria-invalid={Boolean(errors.criticalStock)}
              aria-describedby="admin-critical-stock-error"
            />
            <FieldError
              id="admin-critical-stock-error"
              message={errors.criticalStock}
            />
          </div>
        )}
        <div className="mb-3">
          <label className="form-label" htmlFor="admin-image">
            Imagen del catálogo
          </label>
          <select
            id="admin-image"
            className={`form-select ${errors.image ? "is-invalid" : ""}`}
            value={isUploadedImage(form.image) ? "uploaded" : form.image}
            onChange={(event) =>
              onImageChange(
                event.target.value === "uploaded"
                  ? form.image
                  : event.target.value,
              )
            }
            aria-invalid={Boolean(errors.image)}
            aria-describedby={errors.image ? "admin-image-error" : undefined}
          >
            {isUploadedImage(form.image) && (
              <option value="uploaded">
                Fotografía subida desde el equipo
              </option>
            )}
            {IMAGES.map((image) => (
              <option key={image} value={image}>
                {image}
              </option>
            ))}
          </select>
          <FieldError id="admin-image-error" message={errors.image} />

          {!realCatalog && (
            <>
              <label className="form-label mt-3" htmlFor="admin-upload">
                O sube una fotografía
              </label>
              <input
                ref={photoInput}
                id="admin-upload"
                className="form-control"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onUpload}
                disabled={busy}
                aria-describedby="admin-upload-help"
              />
              <div id="admin-upload-help" className="form-text">
                Formatos JPG, PNG o WEBP, hasta 8 MB. La foto se guarda en este
                navegador.
              </div>

              {uploading && (
                <div role="status" className="admin-upload-status">
                  Preparando fotografía...
                </div>
              )}
            </>
          )}

          <div className="admin-image-preview-box">
            <img
              className="admin-image-preview"
              src={productImageSource(form.image)}
              alt="Vista previa del producto"
            />
            <span>
              {isUploadedImage(form.image)
                ? "Fotografía cargada en este navegador"
                : "Imagen del catálogo"}
            </span>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="admin-description">
            Descripción
          </label>
          <textarea
            id="admin-description"
            rows="3"
            className={`form-control ${errors.description ? "is-invalid" : ""}`}
            maxLength="500"
            value={form.description}
            onChange={(event) => onChange("description", event.target.value)}
            placeholder="Describe el producto y su uso principal."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "admin-description-error" : undefined
            }
          />
          <FieldError
            id="admin-description-error"
            message={errors.description}
          />
        </div>

        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            <Icon name={editingId ? "check" : "plus"} />
            {saving
              ? "Guardando..."
              : editingId
                ? "Guardar cambios"
                : "Crear producto"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onReset}
              disabled={busy}
            >
              Cancelar edición
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
