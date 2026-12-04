import { Link, useOutletContext } from "react-router-dom";
import { formatCLP } from "../../../services/format.js";

export default function CheckoutPage() {
  const { cartItems } = useOutletContext();
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section className="section">
      <div className="container">
        <span className="section-eyebrow">Checkout</span>
        <h1 className="section-title">Finalizar compra</h1>
        <p className="section-lead">
          La conexión con pedidos reales y autenticación llega en la Fase 2. Por
          ahora puedes revisar el resumen del carrito.
        </p>

        <div className="row g-4">
          <div className="col-12 col-lg-7">
            <div className="card admin-card">
              <div className="card-body">
                <h2 className="h5">Productos</h2>
                {cartItems.length === 0 ? (
                  <p className="text-secondary mb-0">Tu carrito está vacío.</p>
                ) : (
                  <ul className="list-unstyled mb-0">
                    {cartItems.map((item) => (
                      <li
                        className="d-flex justify-content-between gap-3 py-2 border-bottom"
                        key={item.id}
                      >
                        <span>
                          {item.name}{" "}
                          <span className="text-secondary">× {item.qty}</span>
                        </span>
                        <strong>{formatCLP(item.price * item.qty)}</strong>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-5">
            <div className="card admin-card">
              <div className="card-body">
                <h2 className="h5">Resumen</h2>
                <p className="d-flex justify-content-between">
                  <span>Total</span>
                  <strong>{formatCLP(total)}</strong>
                </p>
                <div className="d-grid gap-2">
                  <Link className="btn btn-primary" to="/checkout/exito">
                    Continuar
                  </Link>
                  <Link className="btn btn-outline-secondary" to="/productos">
                    Seguir comprando
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
