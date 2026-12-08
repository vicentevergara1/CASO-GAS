import { Link, useLocation } from "react-router-dom";
import { formatCLP } from "../../../services/format.js";

export default function CheckoutSuccessPage() {
  const order = useLocation().state?.order;

  return (
    <section className="section">
      <div className="container">
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">
            ✓
          </span>
          <h1>Pedido confirmado</h1>
          {order ? (
            <>
              <p>
                Registramos el pedido <strong>#{order.id}</strong> por{" "}
                <strong>{formatCLP(order.total)}</strong>.
              </p>
              <p className="text-secondary">
                Estado: {order.status}. Te contactaremos para coordinar la
                entrega.
              </p>
              <ul className="list-unstyled text-start mx-auto mb-4">
                {order.items.map((item) => (
                  <li
                    className="d-flex justify-content-between gap-3 py-1 border-bottom"
                    key={item.productId}
                  >
                    <span>
                      {item.productName}{" "}
                      <span className="text-secondary">× {item.quantity}</span>
                    </span>
                    <strong>{formatCLP(item.unitPrice * item.quantity)}</strong>
                  </li>
                ))}
              </ul>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <Link className="btn btn-primary" to="/orders/mine">
                  Ver mis pedidos
                </Link>
                <Link className="btn btn-outline-secondary" to="/productos">
                  Seguir comprando
                </Link>
              </div>
            </>
          ) : (
            <>
              <p>El pedido se registró correctamente.</p>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <Link className="btn btn-primary" to="/orders/mine">
                  Ver mis pedidos
                </Link>
                <Link className="btn btn-outline-secondary" to="/productos">
                  Volver al catálogo
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
