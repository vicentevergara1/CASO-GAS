import { useEffect, useState } from "react";
import { getTracking } from "../services/dispatchService.js";
import DeliveryMap from "./DeliveryMap.jsx";

export default function CustomerTracking({ orderId }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function reload() {
    setLoading(true); setError("");
    try { setData(await getTracking(orderId)); }
    catch (e) { if (e.status === 404) setError("Este pedido todavía no tiene repartidor asignado."); else setError(e.message); }
    finally { setLoading(false); }
  }
  useEffect(() => {
    reload();
    const timer = window.setInterval(reload, 20000);
    return () => window.clearInterval(timer);
  }, [orderId]);
  return <section className="mt-3 border-top pt-3">
    <div className="d-flex justify-content-between gap-2"><h3 className="h6">Seguimiento de entrega</h3><button className="btn btn-sm btn-outline-secondary" disabled={loading} onClick={reload}>Actualizar ubicación</button></div>
    {loading && <p role="status">Consultando el seguimiento…</p>}
    {error && <p role="alert" className="small text-secondary">{error}</p>}
    {data && <><p className="mb-2">Estado: <strong>{data.status}</strong></p><DeliveryMap delivery={data}/>
      {data.locationUpdatedAt && <p className="small text-secondary">Última ubicación recibida: {new Date(data.locationUpdatedAt).toLocaleString("es-CL")}</p>}
    </>}
  </section>;
}
