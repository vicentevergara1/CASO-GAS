import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { formatCLP } from "../../../services/format.js";
import { env } from "../../../config/env.js";
import { listMyOrders } from "../../../services/orders.service.js";

const CustomerTracking = lazy(
  () => import("../../dispatch/CustomerTracking.jsx"),
);

const STATUS_LABELS = {
  PENDIENTE: "Pendiente",
  EN_PREPARACION: "En preparación",
  ENVIADO: "Enviado",
  ASIGNADO: "Asignado",
  EN_CAMINO: "En camino",
  ENTREGADO: "Entregado",
  CANCELADO: "Cancelado",
};

export default function MyOrdersPage() {
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestKey, setRequestKey] = useState(0);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    listMyOrders({ signal: controller.signal })
      .then((data) => {
        if (active) setOrders(data);
      })
      .catch((reason) => {
        if (reason?.code === "ABORTED") return;
        if (active)
          setError(reason?.message || "No se pudieron cargar tus pedidos.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [requestKey]);

  if (loading) {
    return (
      <section className="section">
        <div className="container text-center" role="status">
          <span className="spinner-border text-primary" aria-hidden="true" />
          <p className="mt-3 mb-0">Cargando pedidos...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <span className="section-eyebrow">Mi cuenta</span>
        <h1 className="section-title">Mis pedidos</h1>
        <p className="section-lead">
          Revisa el estado y el detalle de tus compras.
        </p>

        {error && (
          <div className="alert alert-danger" role="alert">
            <p className="mb-2">{error}</p>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => {
                setLoading(true);
                setError("");
                setRequestKey((key) => key + 1);
              }}
            >
              Reintentar
            </button>
          </div>
        )}

        {!error && orders.length === 0 && (
          <div className="empty-state">
            <h2 className="h5">Todavía no tienes pedidos</h2>
            <p>Cuando confirmes una compra aparecerá aquí.</p>
            <Link className="btn btn-primary" to="/productos">
              Ver catálogo
            </Link>
          </div>
        )}

        <div className="row g-3">
          {orders.map((order) => (
            <div className="col-12" key={order.id}>
              <article className="card admin-card">
                <div className="card-body">
                  <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
                    <div>
                      <h2 className="h5 mb-1">Pedido #{order.id}</h2>
                      <p className="text-secondary mb-0">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString("es-CL")
                          : "Fecha no disponible"}
                      </p>
                    </div>
                    <div className="text-end">
                      <span className="badge text-bg-info">
                        {STATUS_LABELS[order.status] || order.status}
                      </span>
                      <p className="mb-0 mt-2">
                        <strong>{formatCLP(order.total)}</strong>
                      </p>
                    </div>
                  </div>
                  <ul className="list-unstyled mb-0">
                    {order.items.map((item) => (
                      <li
                        className="d-flex justify-content-between gap-3 py-1 border-bottom"
                        key={`${order.id}-${item.productId}`}
                      >
                        <span>
                          {item.productName}{" "}
                          <span className="text-secondary">
                            × {item.quantity}
                          </span>
                        </span>
                        <strong>
                          {formatCLP(item.unitPrice * item.quantity)}
                        </strong>
                      </li>
                    ))}
                  </ul>
                  {env.mode === "real" && order.status !== "CANCELADO" && (
                    <>
                      <button
                        type="button"
                        className="btn btn-outline-primary mt-3"
                        aria-expanded={trackingOrder === order.id}
                        onClick={() =>
                          setTrackingOrder(
                            trackingOrder === order.id ? null : order.id,
                          )
                        }
                      >
                        {trackingOrder === order.id
                          ? "Ocultar seguimiento"
                          : "Seguir entrega"}
                      </button>
                      {trackingOrder === order.id && (
                        <Suspense
                          fallback={<p role="status">Cargando seguimiento…</p>}
                        >
                          <CustomerTracking orderId={order.id} />
                        </Suspense>
                      )}
                    </>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
