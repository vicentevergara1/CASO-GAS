import { useState } from "react";
import Icon from "../../shared/components/Icon.jsx";
import { formatCLP } from "../../services/format.js";
import { validateOrderForm } from "./lib/orderValidation.js";

const PAYMENT_OPTIONS = [
  {
    id: "transfer",
    label: "Transferencia bancaria",
    icon: "bank",
    hint: "Enviamos los datos al confirmar",
  },
  {
    id: "cash",
    label: "Pago contra entrega",
    icon: "cash",
    hint: "Al recibir el pedido",
  },
  {
    id: "card",
    label: "Tarjeta",
    icon: "card",
    hint: "Se coordina sin pedir datos aquí",
  },
];

export default function CheckoutForm({
  items,
  total,
  initialValues = {},
  submitting = false,
  serverError = "",
  onSubmit,
}) {
  const [form, setForm] = useState({
    name: initialValues.name ?? "",
    phone: initialValues.phone ?? "",
    email: initialValues.email ?? "",
    address: initialValues.address ?? "",
    commune: initialValues.commune ?? "",
  });
  const [paymentMethod, setPaymentMethod] = useState("transfer");
  const [error, setError] = useState("");

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setError("");
  };

  function submit(event) {
    event.preventDefault();
    if (submitting) return;

    const message = validateOrderForm({ ...form, paymentMethod }, items);
    if (message) {
      setError(message);
      return;
    }

    setError("");
    onSubmit?.({ ...form, paymentMethod });
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <section
            className="checkout-section"
            aria-labelledby="delivery-title"
          >
            <h2 id="delivery-title" className="h5">
              1. Datos de entrega
            </h2>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="checkout-name">
                  Nombre completo
                </label>
                <input
                  id="checkout-name"
                  className="form-control"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Ej: Juan Pérez"
                  autoComplete="name"
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="checkout-phone">
                  Teléfono
                </label>
                <input
                  id="checkout-phone"
                  className="form-control"
                  required
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+56 9 1234 5678"
                  autoComplete="tel"
                  inputMode="tel"
                />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="checkout-email">
                  Correo electrónico
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  className="form-control"
                  required
                  maxLength={100}
                  value={form.email}
                  onChange={update("email")}
                  placeholder="cliente@gmail.com"
                  autoComplete="email"
                />
                <div className="form-text">
                  Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com.
                </div>
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="checkout-address">
                  Dirección de entrega
                </label>
                <input
                  id="checkout-address"
                  className="form-control"
                  required
                  maxLength={300}
                  value={form.address}
                  onChange={update("address")}
                  placeholder="Calle y número"
                  autoComplete="street-address"
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="checkout-commune">
                  Comuna
                </label>
                <input
                  id="checkout-commune"
                  className="form-control"
                  required
                  value={form.commune}
                  onChange={update("commune")}
                  placeholder="Ej: Maipú"
                  autoComplete="address-level2"
                />
              </div>
            </div>
          </section>

          <section
            className="checkout-section mt-4"
            aria-labelledby="payment-title"
          >
            <h2 id="payment-title" className="h5">
              2. Método de pago
            </h2>
            <fieldset className="payment-options">
              <legend className="visually-hidden">
                Selecciona un método de pago
              </legend>
              {PAYMENT_OPTIONS.map((option) => (
                <label
                  className={`payment-option ${paymentMethod === option.id ? "is-active" : ""}`}
                  key={option.id}
                >
                  <input
                    type="radio"
                    name="checkout-payment"
                    value={option.id}
                    checked={paymentMethod === option.id}
                    onChange={() => {
                      setPaymentMethod(option.id);
                      setError("");
                    }}
                  />
                  <span className="payment-icon" aria-hidden="true">
                    <Icon name={option.icon} size={22} />
                  </span>
                  <span className="payment-copy">
                    <strong>{option.label}</strong>
                    <small>{option.hint}</small>
                  </span>
                </label>
              ))}
            </fieldset>

            {paymentMethod === "transfer" && (
              <div className="alert alert-info mt-3 mb-0" role="note">
                Al confirmar el pedido te enviaremos los datos bancarios para
                completar la transferencia.
              </div>
            )}
            {paymentMethod === "cash" && (
              <div className="alert alert-warning mt-3 mb-0" role="note">
                El pago se realiza al recibir el pedido. Coordinaremos la
                entrega contigo.
              </div>
            )}
            {paymentMethod === "card" && (
              <div className="alert alert-info mt-3 mb-0" role="note">
                El pago con tarjeta se coordina al confirmar. Este formulario no
                solicita ni almacena datos de tarjeta.
              </div>
            )}
          </section>
        </div>

        <div className="col-12 col-lg-5">
          <aside className="checkout-summary" aria-labelledby="summary-title">
            <h2 id="summary-title" className="h5">
              Resumen del pedido
            </h2>
            <div className="checkout-items">
              {items.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <small>
                      {item.qty} × {formatCLP(item.price)}
                    </small>
                  </div>
                  <strong>{formatCLP(item.price * item.qty)}</strong>
                </div>
              ))}
            </div>
            <div className="checkout-total">
              <span>Total</span>
              <strong>{formatCLP(total)}</strong>
            </div>
            <p className="checkout-security-note">
              <Icon name="lock" size={16} />
              Tus datos se usan solo para coordinar este pedido.
            </p>
            {(error || serverError) && (
              <div className="alert alert-danger mb-0" role="alert">
                {error || serverError}
              </div>
            )}
            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 mt-3"
              disabled={submitting}
            >
              {submitting
                ? "Registrando pedido..."
                : `Finalizar pedido · ${formatCLP(total)}`}
            </button>
          </aside>
        </div>
      </div>
    </form>
  );
}
