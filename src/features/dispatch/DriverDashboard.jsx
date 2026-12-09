import { useCallback, useEffect, useRef, useState } from "react";
import {
  getMyDeliveries,
  setDeliveryStatus,
  setDriverLocation,
} from "../../services/dispatch.service.js";
import DeliveryMap from "./DeliveryMap.jsx";
import { canProgressDelivery } from "./dispatchRules.js";

export default function DriverDashboard() {
  const [deliveries, setDeliveries] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  const [paid, setPaid] = useState({});
  const tracker = useRef(null);
  const lastSent = useRef(0);
  const [trackingId, setTrackingId] = useState(null);
  useEffect(
    () => () => {
      if (tracker.current != null && navigator.geolocation)
        navigator.geolocation.clearWatch(tracker.current);
    },
    [],
  );
  const load = useCallback(
    ({ signal } = {}) =>
      getMyDeliveries({ signal })
        .then((assigned) => {
          if (signal?.aborted) return;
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
  async function change(id, status) {
    if (status === "ENTREGADO") stopTracking();
    setBusy(true);
    setError("");
    try {
      await setDeliveryStatus(id, {
        status,
        paymentConfirmed: status === "ENTREGADO" && paid[id] === true,
      });
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  function gps(id) {
    if (!navigator.geolocation) {
      setError("El dispositivo no tiene geolocalización.");
      return;
    }
    setError("");
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          await setDriverLocation(id, {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
          await load();
        } catch (e) {
          setError(e.message);
        } finally {
          setBusy(false);
        }
      },
      (err) => {
        setBusy(false);
        setError(`No se pudo compartir ubicación: ${err.message}`);
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 20000 },
    );
  }
  function stopTracking() {
    if (tracker.current != null && navigator.geolocation)
      navigator.geolocation.clearWatch(tracker.current);
    tracker.current = null;
    setTrackingId(null);
  }
  function startTracking(id) {
    if (!navigator.geolocation) {
      setError("Este dispositivo no permite utilizar GPS.");
      return;
    }
    stopTracking();
    setError("");
    setTrackingId(id);
    lastSent.current = 0;
    tracker.current = navigator.geolocation.watchPosition(
      async (position) => {
        if (Date.now() - lastSent.current < 15000) return;
        lastSent.current = Date.now();
        try {
          await setDriverLocation(id, {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          await load();
        } catch (err) {
          setError(
            "La ubicación no se pudo guardar; vuelve a intentarlo cuando haya conexión. " +
              err.message,
          );
        }
      },
      (err) => {
        setError("GPS: " + err.message);
        stopTracking();
      },
      { enableHighAccuracy: false, maximumAge: 15000, timeout: 15000 },
    );
  }
  return (
    <section className="container pb-5">
      <div className="d-flex justify-content-between align-items-center">
        <h1>Mis entregas</h1>
      </div>
      <p>
        Compartir GPS en vivo es opcional y solo funciona mientras tengas
        abierta esta pantalla y autorices la ubicación. Si la conexión falla, se
        muestra un error; no se marca un envío como guardado.
      </p>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <button
        className="btn btn-outline-primary mb-3"
        onClick={reload}
        disabled={busy}
      >
        Actualizar entregas
      </button>
      {deliveries.map((d) => (
        <article key={d.id} className="card p-3 mb-3">
          <h2 className="h5">
            Pedido #{d.orderId} — {d.status}
          </h2>
          <p>{d.address}</p>
          <DeliveryMap delivery={d} />
          {d.status !== "ENTREGADO" && (
            <div className="mt-3 d-flex flex-wrap gap-2">
              <button
                className="btn btn-outline-primary"
                disabled={busy}
                onClick={() => gps(d.id)}
              >
                Enviar ubicación ahora
              </button>
              {trackingId === d.id ? (
                <button
                  className="btn btn-outline-danger"
                  onClick={stopTracking}
                >
                  Detener GPS en vivo
                </button>
              ) : (
                <button
                  className="btn btn-outline-primary"
                  onClick={() => startTracking(d.id)}
                >
                  Compartir ubicación en vivo
                </button>
              )}
              {canProgressDelivery(d.status, "EN_CAMINO") && (
                <button
                  className="btn btn-primary"
                  disabled={busy}
                  onClick={() => change(d.id, "EN_CAMINO")}
                >
                  Iniciar trayecto
                </button>
              )}
              {d.status === "EN_CAMINO" && (
                <div className="d-flex flex-wrap align-items-center gap-2">
                  <label>
                    <input
                      type="checkbox"
                      checked={!!paid[d.id]}
                      onChange={(e) =>
                        setPaid((p) => ({ ...p, [d.id]: e.target.checked }))
                      }
                    />{" "}
                    Confirmo que recibí el pago
                  </label>
                  <button
                    className="btn btn-success"
                    disabled={busy || !paid[d.id]}
                    onClick={() => change(d.id, "ENTREGADO")}
                  >
                    Confirmar entrega
                  </button>
                </div>
              )}
            </div>
          )}
          {d.paymentRegisteredAt && (
            <p className="alert alert-success mt-2">
              Pago registrado al confirmar entrega.
            </p>
          )}
        </article>
      ))}
      {!deliveries.length && !busy && (
        <div className="alert alert-info">No tienes pedidos asignados.</div>
      )}
    </section>
  );
}
