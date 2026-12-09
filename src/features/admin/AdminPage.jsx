import { useRef, useState } from "react";
import { prepareProductImage } from "../../data/productImages.js";
import { normalizeText } from "../../services/format.js";
import { productsMode } from "../../services/products.service.js";
import { useToast } from "../../shared/feedback/ToastContext.jsx";
import AdminConfirmDialog from "./components/AdminConfirmDialog.jsx";
import AdminProductForm from "./components/AdminProductForm.jsx";
import AdminProductList from "./components/AdminProductList.jsx";
import { hasErrors, validateProductForm } from "./lib/productValidation.js";

const FIELD_IDS = {
  code: "admin-code",
  criticalStock: "admin-critical-stock",
  name: "admin-name",
  category: "admin-category",
  price: "admin-price",
  stock: "admin-stock",
  image: "admin-image",
  description: "admin-description",
};

const BLANK_PRODUCT = {
  code: "",
  criticalStock: "",
  name: "",
  category: "Cilindros",
  price: "",
  stock: "100",
  image: "5kg.png",
  description: "",
  featured: false,
};

function formFromProduct(product) {
  return {
    code: product.code ?? "",
    criticalStock: String(product.criticalStock ?? ""),
    name: product.name,
    category: product.category,
    price: String(product.price),
    stock: String(product.stock ?? 100),
    image: product.image,
    description: product.description,
    featured: product.featured,
  };
}

export default function AdminPage({
  products,
  onSave,
  onDelete,
  initialEditId = null,
}) {
  const initialProduct = initialEditId
    ? products.find((product) => product.id === initialEditId)
    : null;
  const [editingId, setEditingId] = useState(initialProduct?.id ?? null);
  const [form, setForm] = useState(() =>
    initialProduct ? formFromProduct(initialProduct) : { ...BLANK_PRODUCT },
  );
  const { notify } = useToast();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [filter, setFilter] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const uploadRequest = useRef(0);
  const photoInput = useRef(null);

  const items = products.filter((product) =>
    normalizeText(product.name).includes(normalizeText(filter)),
  );

  function reset() {
    uploadRequest.current += 1;
    setUploading(false);
    if (photoInput.current) photoInput.current.value = "";
    setEditingId(null);
    setForm({ ...BLANK_PRODUCT });
    setFieldErrors({});
  }

  function edit(product) {
    uploadRequest.current += 1;
    setUploading(false);
    if (photoInput.current) photoInput.current.value = "";
    setEditingId(product.id);
    setForm(formFromProduct(product));
    setError("");
    setFieldErrors({});
    window.setTimeout(() => {
      document
        .getElementById("admin-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  async function submit(event) {
    event.preventDefault();
    const errors = validateProductForm(form, {
      requireCode: productsMode === "real",
    });
    setFieldErrors(errors);

    if (hasErrors(errors)) {
      setError("Revisa los campos marcados antes de guardar.");
      const first = Object.keys(FIELD_IDS).find((field) => errors[field]);
      if (first) document.getElementById(FIELD_IDS[first])?.focus();
      return;
    }

    setSaving(true);
    setError("");
    try {
      await onSave(form, editingId);
      notify(
        editingId
          ? "Producto actualizado correctamente."
          : "Producto agregado al catálogo.",
      );
      reset();
    } catch (reason) {
      setError(reason?.message || "No se pudo guardar el producto.");
    } finally {
      setSaving(false);
    }
  }

  function remove(product) {
    setPendingDelete(product);
  }

  async function confirmRemove() {
    if (!pendingDelete) return;
    const product = pendingDelete;
    setDeleting(true);
    setError("");
    try {
      await onDelete(product.id);
      if (editingId === product.id) reset();
      notify("Producto eliminado del catálogo.", { tone: "success" });
      setPendingDelete(null);
    } catch (reason) {
      setError(reason?.message || "No se pudo eliminar el producto.");
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  async function uploadPhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const requestId = uploadRequest.current + 1;
    uploadRequest.current = requestId;
    setUploading(true);
    setError("");

    try {
      const image = await prepareProductImage(file);
      if (uploadRequest.current !== requestId) return;
      setForm((current) => ({ ...current, image }));
      setFieldErrors((current) => ({ ...current, image: "" }));
    } catch (reason) {
      if (uploadRequest.current === requestId) {
        setError(reason?.message || "No se pudo procesar la imagen.");
      }
    } finally {
      if (uploadRequest.current === requestId) {
        setUploading(false);
        if (photoInput.current) photoInput.current.value = "";
      }
    }
  }

  function change(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: "" }));
    setError("");
  }

  function changeImage(value) {
    uploadRequest.current += 1;
    setUploading(false);
    change("image", value);
  }

  return (
    <div className="container">
      <div className="admin-page-heading">
        <div>
          <span className="section-eyebrow">Catálogo</span>
          <h1>Administración del catálogo</h1>
          <p>Crea, edita y elimina los productos que ve la tienda.</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="row g-4">
        <div className="col-12 col-lg-5">
          <AdminProductForm
            form={form}
            editingId={editingId}
            uploading={uploading}
            saving={saving}
            errors={fieldErrors}
            realCatalog={productsMode === "real"}
            photoInput={photoInput}
            onChange={change}
            onImageChange={changeImage}
            onUpload={uploadPhoto}
            onSubmit={submit}
            onReset={reset}
          />
        </div>
        <div className="col-12 col-lg-7">
          <AdminProductList
            products={products}
            items={items}
            filter={filter}
            onFilterChange={setFilter}
            onClearFilter={() => setFilter("")}
            onEdit={edit}
            onRemove={remove}
          />
        </div>
      </div>

      {pendingDelete && (
        <AdminConfirmDialog
          title="Eliminar producto"
          message={`¿Eliminar ${pendingDelete.name} del catálogo? Esta acción no se puede deshacer.`}
          busy={deleting}
          onCancel={() => setPendingDelete(null)}
          onConfirm={confirmRemove}
        />
      )}
    </div>
  );
}
