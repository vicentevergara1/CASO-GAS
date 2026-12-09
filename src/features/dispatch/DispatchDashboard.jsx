import { useCallback, useEffect, useState } from "react";
import { listOrders } from "../../services/adapters/orders.real.js";
import { listDrivers } from "../../services/adapters/users.real.js";
import {
  getDeliveries,
  assignDelivery,
  setDeliveryStatus,
} from "../../services/dispatch.service.js";
import DeliveryMap from "./DeliveryMap.jsx";

export default function DispatchDashboard() {
  const [orders, setOrders] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [driverEmail, setDriverEmail] = useState("");
  const [point, setPoint] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(true);
  const [paid, setPaid] = useState({});
  const load = useCallback(
    ({ signal } = {}) =>
      Promise.all([
        listOrders({ signal }),
        listDrivers({ signal }),
        getDeliveries({ signal }),
      ])
        .then(([all, people, assigned]) => {
          if (signal?.aborted) return;
          setOrders(all);
          setDrivers(people);
          setDeliveries(assigned);
        })
        .catch((reason) => {
          if (!signal?.aborted) setError(reason.message);
        })
        .finally(() => {
          if (!signal?.aborted) setBusy(false);
        }),
    [],
  );
  useEffect(() => {
    const controller = new AbortController();
    load({ signal: controller.signal });
    return () => controller.abort();
  }, [load]);

  function reload() {
    setError("");
    setBusy(true);
    load();
  }
  const assignedIds = new Set(deliveries.map((d) => d.orderId));
  const unassigned = orders.filter(
    (o) =>
      !assignedIds.has(o.id) && ["PENDIENTE", "ASIGNADO"].includes(o.status),
  );
  const dateFormat = new Intl.DateTimeFormat("es-CL", {
    timeZone: "America/Santiago",
  });
  const today = dateFormat.format(new Date());
  const todaysOrders = new Set(
    orders
      .filter(
        (o) =>
          o.createdAt && dateFormat.format(new Date(o.createdAt)) === today,
      )
      .map((o) => o.id),
  );
  const todaysDeliveries = deliveries.filter((d) =>
    todaysOrders.has(d.orderId),
  );
  async function assign(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!point) {
      setError("Selecciona en el mapa el punto de entrega antes de asignar.");
      return;
    }
    setBusy(true);
    try {
      await assignDelivery({ orderId: Number(orderId), driverEmail, ...point });
      setMessage("Pedido asignado correctamente.");
      setOrderId("");
      setPoint(null);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function progress(delivery, status) {
    setBusy(true);
    setError("");
    try {
      await setDeliveryStatus(delivery.id, {
        status,
        paymentConfirmed: status === "ENTREGADO" && paid[delivery.id] === true,
      });
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="container pb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h1 className="h2">Despacho de pedidos</h1>
          <p>Vista de operadora y administración.</p>
        </div>
      </div>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {message && (
        <div className="alert alert-success" role="status">
          {message}
        </div>
      )}
      <div className="row g-3">
        <section className="col-12 col-lg-5">
          <div className="card p-3">
            <h2 className="h5">Asignar pedido a repartidor</h2>
            <form onSubmit={assign}>
              <label className="form-label" htmlFor="delivery-order">
                Pedido pendiente
              </label>
              <select
                id="delivery-order"
                className="form-select mb-2"
                required
                value={orderId}
                onChange={(e) => {
                  setOrderId(e.target.value);
                  setPoint(null);
                }}
              >
                <option value="">Selecciona el pedido</option>
                {unassigned.map((o) => (
                  <option key={o.id} value={o.id}>
                    #{o.id} — {o.address}, {o.commune}
                  </option>
                ))}
              </select>
              <label className="form-label" htmlFor="delivery-driver">
                Repartidor activo
              </label>
              <select
                id="delivery-driver"
                className="form-select mb-2"
                required
                value={driverEmail}
                onChange={(e) => setDriverEmail(e.target.value)}
              >
                <option value="">Selecciona repartidor</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.email}>
                    {d.name}
                  </option>
                ))}
              </select>
              <DeliveryMap selected={point} onSelect={setPoint} />
              <button
                className="btn btn-primary mt-3"
                disabled={busy || !orderId || !driverEmail || !point}
              >
                Asignar
              </button>
            </form>
          </div>
        </section>
        <section className="col-12 col-lg-7">
          <div className="card p-3">
            <div className="d-flex justify-content-between">
              <h2 className="h5">Entregas asignadas</h2>
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={reload}
              >
                Actualizar
              </button>
            </div>
            {busy && <p role="status">Actualizando...</p>}
            {todaysDeliveries.length > 0 && (
              <section className="my-3">
                <h3 className="h6">Mapa de despachos del día</h3>
                <DeliveryMap deliveries={todaysDeliveries} />
              </section>
            )}
            {deliveries.map((d) => (
              <article className="border rounded p-3 my-2" key={d.id}>
                <strong>Pedido #{d.orderId}</strong> · {d.status}
                <p className="mb-1">{d.address}</p>
                <p className="small">Repartidor: {d.driverEmail}</p>
                <DeliveryMap delivery={d} />
                {d.status === "ASIGNADO" && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary mt-2"
                    disabled={busy}
                    onClick={() => progress(d, "EN_CAMINO")}
                  >
                    Marcar en camino
                  </button>
                )}
                {d.status === "EN_CAMINO" && (
                  <div className="mt-2 d-flex flex-wrap gap-2 align-items-center">
                    <label>
                      <input
                        type="checkbox"
                        checked={!!paid[d.id]}
                        onChange={(e) =>
                          setPaid((v) => ({ ...v, [d.id]: e.target.checked }))
                        }
                      />{" "}
                      Recibieron el pago
                    </label>
                    <button
                      type="button"
                      className="btn btn-sm btn-success"
                      disabled={busy || !paid[d.id]}
                      onClick={() => progress(d, "ENTREGADO")}
                    >
                      Confirmar entrega
                    </button>
                  </div>
                )}
              </article>
            ))}
            {!deliveries.length && !busy && (
              <p>Todavía no hay repartos asignados.</p>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
