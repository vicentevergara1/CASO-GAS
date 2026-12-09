import { useEffect, useState } from "react";
import { getTracking } from "../../services/dispatch.service.js";
import DeliveryMap from "./DeliveryMap.jsx";

export default function CustomerTracking({ orderId }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function reload() {
      try {
        const delivery = await getTracking(orderId, {
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setData(delivery);
          setError("");
        }
      } catch (reason) {
        if (!controller.signal.aborted) {
          setError(
            reason.status === 404
              ? "Este pedido todavía no tiene repartidor asignado."
              : reason.message,
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    reload();
    const timer = window.setInterval(reload, 20000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [orderId, refresh]);

  return (
    <section className="mt-3 border-top pt-3">
      <div className="d-flex flex-wrap justify-content-between gap-2">
        <h3 className="h6">Seguimiento de entrega</h3>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          disabled={loading}
          onClick={() => {
            setLoading(true);
            setRefresh((value) => value + 1);
          }}
        >
          Actualizar ubicación
        </button>
      </div>
      {loading && <p role="status">Consultando el seguimiento…</p>}
      {error && (
        <p role="alert" className="small text-secondary">
          {error}
        </p>
      )}
      {data && (
        <>
          <p className="mb-2">
            Estado: <strong>{data.status}</strong>
          </p>
          <DeliveryMap delivery={data} />
          {data.locationUpdatedAt && (
            <p className="small text-secondary">
              Última ubicación recibida:{" "}
              {new Date(data.locationUpdatedAt).toLocaleString("es-CL")}
            </p>
          )}
        </>
      )}
    </section>
  );
}
