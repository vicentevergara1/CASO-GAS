import { useCallback, useEffect, useState } from "react";
import { getMyOrders } from "../services/orderService.js";
import CustomerTracking from "./CustomerTracking.jsx";

const money = (amount) => `$${Number(amount ?? 0).toLocaleString("es-CL")}`;

function localDate(value) {
  if (!value) return "Fecha no disponible";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "Fecha no disponible" : parsed.toLocaleString("es-CL");
}

export default function MyOrders({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getMyOrders();
      if (!Array.isArray(result)) throw new Error("La API devolvió un historial de pedidos inválido.");
      setOrders(result);
    } catch (reason) {
      setError(reason.message || "No se pudo consultar tu historial de pedidos.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  return (
    <main className="py-5 bg-light min-vh-100" style={{ paddingTop: 110 }}>
      <section className="container py-4" aria-labelledby="my-orders-title">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <span className="text-primary fw-semibold small">MI CUENTA</span>
            <h1 id="my-orders-title" className="h2 fw-bold mb-1">Mis pedidos</h1>
            <p className="text-secondary mb-0">Consulta el historial de tus pedidos registrados.</p>
          </div>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-outline-secondary" onClick={onBack}>Volver a la tienda</button>
            <button type="button" className="btn btn-outline-primary" onClick={reload} disabled={loading}>Actualizar</button>
          </div>
        </div>
        {error && <div role="alert" className="alert alert-danger">{error}</div>}
        {loading ? <p role="status">Consultando el historial…</p> : orders.length === 0 ? (
          <div className="alert alert-info">Todavía no tienes pedidos registrados.</div>
        ) : (
          <div className="row g-3">
            {orders.map((order) => (
              <div key={order.id} className="col-12 col-lg-6">
                <article className="card h-100 shadow-sm border-0">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start gap-3 flex-wrap mb-2">
                      <h2 className="h5 mb-0">Pedido #{order.id}</h2>
                      <span className="badge text-bg-secondary">{order.status || "PENDIENTE"}</span>
                    </div>
                    <p className="small text-secondary mb-2">{localDate(order.createdAt)}</p>
                    <p className="mb-2"><strong>Dirección:</strong> {order.address}, {order.commune}</p>
                    <ul className="list-group list-group-flush mb-3">
                      {(order.items || []).map((item) => (
                        <li className="list-group-item px-0 d-flex justify-content-between gap-2" key={`${order.id}-${item.productId}`}>
                          <span>{item.productName} × {item.quantity}</span>
                          <span>{money(item.unitPrice * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="d-flex justify-content-between border-top pt-3"><strong>Total</strong><strong>{money(order.total)}</strong></div>
                    <CustomerTracking orderId={order.id} />
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
