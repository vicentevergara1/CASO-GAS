import { env } from "../../../config/env.js";
import { useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import CheckoutForm from "../CheckoutForm.jsx";
import { useAuth } from "../../auth/context/AuthContext.jsx";
import { useCart } from "../../cart/context/CartContext.jsx";
import { placeOrder } from "../../../services/orders.service.js";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const { onOrderPlaced } = useOutletContext();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setServerError("");
    try {
      const order = await placeOrder({
        items: items.map(({ id, qty }) => ({ id, qty })),
        ...form,
      });
      clear();
      onOrderPlaced?.();
      navigate("/checkout/exito", { replace: true, state: { order } });
    } catch (reason) {
      setServerError(
        reason?.message ||
          "No se pudo registrar el pedido. Revisa los datos e inténtalo nuevamente.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <span className="empty-state-icon" aria-hidden="true">
              🛒
            </span>
            <h1>Tu carrito está vacío</h1>
            <p>Agrega productos antes de finalizar una compra.</p>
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
        <span className="section-eyebrow">Checkout</span>
        <h1 className="section-title">Finalizar compra</h1>
        <p className="section-lead">
          Revisa tus datos de entrega y confirma el pedido. El stock se
          actualizará cuando el pedido sea aceptado.
        </p>

        <CheckoutForm
          cashOnly={env.mode === "real"}
          items={items}
          total={total}
          initialValues={{
            name:
              user?.name ??
              [user?.firstName, user?.lastName].filter(Boolean).join(" "),
            email: user?.email ?? "",
          }}
          submitting={submitting}
          serverError={serverError}
          onSubmit={handleSubmit}
        />
      </div>
    </section>
  );
}
