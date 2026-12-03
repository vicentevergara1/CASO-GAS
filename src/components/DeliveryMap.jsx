import { useEffect, useRef } from "react";

export default function DeliveryMap({ delivery = null, selected = null, onSelect = null }) {
  const holder = useRef(null);
  const instance = useRef(null);
  const pick = useRef(onSelect);
  pick.current = onSelect;
  useEffect(() => {
    if (!holder.current || !window.L) return;
    const L = window.L;
    const location = [selected?.latitude || delivery?.deliveryLatitude || -36.6066,
                      selected?.longitude || delivery?.deliveryLongitude || -72.1034];
    const map = L.map(holder.current).setView(location, 13);
    instance.current = map;
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
    if (pick.current) map.on("click", ({ latlng }) => pick.current?.({ latitude: Number(latlng.lat.toFixed(6)), longitude: Number(latlng.lng.toFixed(6)) }));
    const pins = [];
    if (selected || delivery?.deliveryLatitude != null) {
      const lat = selected?.latitude ?? delivery.deliveryLatitude;
      const lng = selected?.longitude ?? delivery.deliveryLongitude;
      pins.push(L.marker([lat, lng]).addTo(map).bindPopup("Dirección de entrega"));
    }
    if (delivery?.driverLatitude != null && delivery?.driverLongitude != null) {
      pins.push(L.marker([delivery.driverLatitude, delivery.driverLongitude]).addTo(map)
        .bindPopup("Ubicación enviada por el repartidor"));
    }
    if (pins.length > 1) map.fitBounds(L.featureGroup(pins).getBounds().pad(0.3));
    else if (pins.length === 1) map.setView(pins[0].getLatLng(), 14);
    setTimeout(() => map.invalidateSize(), 50);
    return () => { instance.current = null; map.remove(); };
  }, [selected?.latitude, selected?.longitude, delivery?.deliveryLatitude, delivery?.deliveryLongitude,
      delivery?.driverLatitude, delivery?.driverLongitude]);
  return (
    <div>
      <div ref={holder} style={{ height: 310, width: "100%", borderRadius: 12, zIndex: 0 }}
           aria-label="Mapa interactivo de entregas" role="application" />
      {!window.L && <p className="alert alert-warning small mt-2">El mapa necesita conexión a Leaflet y OpenStreetMap.</p>}
      <p className="small text-secondary mt-2 mb-0">{onSelect ? "Haz clic en el mapa para marcar el punto real de entrega." : "Ubicaciones recibidas del sistema; no se generan posiciones ficticias."}</p>
    </div>
  );
}
