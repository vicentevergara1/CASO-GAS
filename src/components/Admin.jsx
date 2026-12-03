import { useRef, useState } from "react";
import { isUploadedImage, prepareProductImage, productImageSource } from "../data/productImages.js";
import { validateProductForm } from "../validation/productValidation.js";

const IMAGES = [
  "5kg.png", "11kg.png", "15kg.png", "45kg.png", "1.5m.webp", "3m.webp",
  "abrazadera.webp", "kit.jpeg", "regulador-estandar.png", "regulador-alta-presion.png",
  "regulador-dual.png", "porta-cilindro.jpg", "tapa-protectora.webp", "detector.jpg",
];

const blank = {
  name: "",
  category: "Cilindros",
  price: "",
  stock: "100",
  image: "5kg.png",
  description: "",
  featured: false,
};

export default function Admin({ products, categories = [], onSave, onDelete, onClose }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ ...blank });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const uploadRequest = useRef(0);
  const photoInput = useRef(null);

  const items = products.filter((product) => product.name.toLowerCase().includes(filter.toLowerCase()));

  function edit(product) {
    uploadRequest.current += 1;
    setUploading(false);
    if (photoInput.current) photoInput.current.value = "";
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock ?? 0),
      image: product.image,
      description: product.description,
      featured: product.featured,
    });
    setMessage("");
    setError("");
    document.getElementById("admin-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function reset() {
    uploadRequest.current += 1;
    setUploading(false);
    if (photoInput.current) photoInput.current.value = "";
    setEditingId(null);
    setForm({ ...blank });
  }

  async function submit(event) {
    event.preventDefault();
    const categoryNames = categories.map((category) => typeof category === "string" ? category : category.name).filter(Boolean);
    const validationError = validateProductForm(form, categoryNames);
    if (validationError) {
      setError(validationError);
      setMessage("");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onSave({ ...form, price: Number(form.price), stock: Number(form.stock) }, editingId);
      setMessage(editingId ? "Producto actualizado correctamente." : "Producto agregado al catálogo.");
      setError("");
      reset();
    } catch (reason) {
      setError(reason.message || "No se pudo completar la operación.");
      setMessage("");
    } finally {
      setSaving(false);
    }
  }

  async function remove(product) {
    if (!window.confirm(`¿Eliminar ${product.name} del catálogo?`)) return;
    try {
      await onDelete(product.id);
      if (editingId === product.id) reset();
      setMessage("Producto eliminado del catálogo.");
      setError("");
    } catch (reason) {
      setError(reason.message || "No se pudo completar la operación.");
      setMessage("");
    }
  }

  async function uploadPhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const request = ++uploadRequest.current;
    setUploading(true);
    setError("");
    setMessage("");
    try {
      const image = await prepareProductImage(file);
      if (request !== uploadRequest.current) return;
      setForm((current) => ({ ...current, image }));
    } catch (reason) {
      if (request === uploadRequest.current) setError(reason.message || "No se pudo completar la operación.");
    } finally {
      if (request === uploadRequest.current) setUploading(false);
      if (photoInput.current) photoInput.current.value = "";
    }
  }

  function change(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  }

  const categoryNames = categories.map((category) => typeof category === "string" ? category : category.name).filter(Boolean);

  return (
    <section className="py-5 admin-page" id="administracion">
      <div className="container">
        <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center mb-4">
          <div>
            <span className="text-primary fw-semibold">GESTIÓN DE PRODUCTOS</span>
            <h1 className="h2 fw-bold mb-1">Administración del catálogo</h1>
            <p className="text-secondary mb-0">Los cambios se guardan en el catálogo del backend.</p>
          </div>
          <button type="button" className="btn btn-outline-primary" onClick={onClose}>Volver a la tienda</button>
        </div>
        {message && <div className="alert alert-success" role="status">{message}</div>}
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        <div className="row g-4">
          <div className="col-12 col-lg-5">
            <form id="admin-form" onSubmit={submit} className="card shadow-sm border-0 admin-form">
              <div className="card-body p-4">
                <h2 className="h5 fw-bold mb-3">{editingId ? "Editar producto" : "Nuevo producto"}</h2>
                <div className="mb-3">
                  <label className="form-label" htmlFor="admin-name">Nombre</label>
                  <input required id="admin-name" className="form-control" maxLength={100} value={form.name} onChange={(event) => change("name", event.target.value)} />
                </div>
                <div className="row g-3 mb-3">
                  <div className="col-12 col-sm-6">
                    <label className="form-label" htmlFor="admin-category">Categoría</label>
                    <select required id="admin-category" className="form-select" value={form.category} onChange={(event) => change("category", event.target.value)}>
                      {categoryNames.map((category) => <option key={category}>{category}</option>)}
                    </select>
                  </div>
                  <div className="col-12 col-sm-6">
                    <label className="form-label" htmlFor="admin-price">Precio ($ CLP)</label>
                    <input required id="admin-price" className="form-control" type="number" min="1" step="1" value={form.price} onChange={(event) => change("price", event.target.value)} />
                  </div>
                  <div className="col-12 col-sm-6">
                    <label className="form-label" htmlFor="admin-stock">Stock disponible</label>
                    <input required id="admin-stock" className="form-control" type="number" min="0" step="1" value={form.stock} onChange={(event) => change("stock", event.target.value)} />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="admin-image">Elegir imagen existente</label>
                  <select id="admin-image" className="form-select" value={isUploadedImage(form.image) ? "uploaded" : form.image} onChange={(event) => { uploadRequest.current += 1; setUploading(false); change("image", event.target.value); }}>
                    {isUploadedImage(form.image) && <option value="uploaded">Foto subida desde el computador</option>}
                    {IMAGES.map((image) => <option key={image} value={image}>{image}</option>)}
                  </select>
                  <label className="form-label mt-3" htmlFor="admin-upload">O subir una fotografía desde tu equipo</label>
                  <input ref={photoInput} id="admin-upload" className="form-control" type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadPhoto} disabled={uploading} />
                  <div className="form-text">Formatos JPG, PNG o WEBP, hasta 8 MB. La imagen optimizada se envía al backend.</div>
                  {uploading && <div role="status" className="text-primary small mt-2">Preparando fotografía...</div>}
                  <div className="admin-image-preview-box mt-3">
                    <img className="admin-image-preview" src={productImageSource(form.image)} alt="Vista previa del producto" />
                    <span className="small text-secondary">{isUploadedImage(form.image) ? "Fotografía cargada" : "Imagen del catálogo"}</span>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="admin-description">Descripción</label>
                  <textarea required id="admin-description" rows="3" className="form-control" maxLength={500} value={form.description} onChange={(event) => change("description", event.target.value)} />
                </div>
                <label className="form-check mb-3">
                  <input className="form-check-input" type="checkbox" checked={form.featured} onChange={(event) => change("featured", event.target.checked)} />
                  <span className="form-check-label">Producto destacado</span>
                </label>
                <div className="d-flex flex-wrap gap-2">
                  <button type="submit" className="btn btn-primary" disabled={uploading || saving || categoryNames.length === 0}>{saving ? "Guardando…" : editingId ? "Guardar cambios" : "Crear producto"}</button>
                  {editingId && <button type="button" className="btn btn-outline-secondary" onClick={reset}>Cancelar edición</button>}
                </div>
              </div>
            </form>
          </div>
          <div className="col-12 col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center mb-3">
                  <h2 className="h5 fw-bold mb-0">Productos ({products.length})</h2>
                  <input type="search" aria-label="Buscar productos para administrar" className="form-control admin-list-search" placeholder="Buscar producto..." value={filter} onChange={(event) => setFilter(event.target.value)} />
                </div>
                {items.length === 0 ? <p className="text-secondary">No hay productos para mostrar.</p> :
                  <div className="admin-list">
                    {items.map((product) => <div key={product.id} className="admin-list-item">
                      <img src={productImageSource(product.image)} alt="" />
                      <div className="admin-list-info">
                        <strong>{product.name}</strong>
                        <span className="text-secondary small">{product.category} · ${Number(product.price).toLocaleString("es-CL")} · Stock: {Number(product.stock ?? 0)}</span>
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => edit(product)}>Editar</button>
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => remove(product)}>Eliminar</button>
                      </div>
                    </div>)}
                  </div>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
