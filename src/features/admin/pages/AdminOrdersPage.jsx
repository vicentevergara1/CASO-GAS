import { useEffect, useState } from "react";
import { formatCLP } from "../../../services/format.js";
import { listOrders } from "../../../services/adapters/orders.real.js";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    listOrders({ signal: controller.signal })
      .then(setOrders)
      .catch((reason) => {
        if (!controller.signal.aborted) setError(reason.message);
      });
    return () => controller.abort();
  }, [attempt]);

  return (
    <section className="container">
      <h1>Pedidos</h1>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
          <button
            type="button"
            className="btn btn-sm btn-outline-danger ms-2"
            onClick={() => {
              setError("");
              setAttempt(attempt + 1);
            }}
          >
            Reintentar
          </button>
        </div>
      )}
      {!error && !orders && <p role="status">Cargando pedidos…</p>}
      {orders?.length === 0 && <p>Todavía no hay pedidos.</p>}
      {orders?.map((order) => (
        <details key={order.id} className="card admin-card p-3 mb-3">
          <summary>
            Pedido #{order.id} · {order.status} · {formatCLP(order.total)}
          </summary>
          <p className="mt-2">
            {order.customerName} · {order.address}, {order.commune}
          </p>
          <ul>
            {order.items.map((item) => (
              <li key={item.productId}>
                {item.productName} × {item.quantity}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
