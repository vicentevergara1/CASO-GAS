import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./dispatch.css";
import marker from "leaflet/dist/images/marker-icon.png";
import markerRetina from "leaflet/dist/images/marker-icon-2x.png";
import shadow from "leaflet/dist/images/marker-shadow.png";

const markerIcon = L.icon({
  iconUrl: marker,
  iconRetinaUrl: markerRetina,
  shadowUrl: shadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
const chillan = [-36.6066, -72.1034];
const empty = [];

export default function DeliveryMap({
  delivery = null,
  deliveries = empty,
  selected = null,
  onSelect = null,
}) {
  const holder = useRef(null);
  const layers = useRef(null);

  useEffect(() => {
    const map = L.map(holder.current).setView(chillan, 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);
    const points = L.featureGroup().addTo(map);
    layers.current = { map, points };
    return () => map.remove();
  }, []);

  useEffect(() => {
    if (!onSelect) return;
    const { map } = layers.current;
    function select({ latlng }) {
      onSelect({
        latitude: Number(latlng.lat.toFixed(6)),
        longitude: Number(latlng.lng.toFixed(6)),
      });
    }
    map.on("click", select);
    return () => map.off("click", select);
  }, [onSelect]);

  useEffect(() => {
    const { map, points } = layers.current;
    points.clearLayers();
    function addPin(latitude, longitude, label) {
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;
      L.marker([latitude, longitude], { icon: markerIcon })
        .bindPopup(label)
        .addTo(points);
    }

    for (const entry of delivery ? [delivery] : deliveries) {
      addPin(
        entry.deliveryLatitude,
        entry.deliveryLongitude,
        `Destino del pedido #${entry.orderId}`,
      );
      addPin(
        entry.driverLatitude,
        entry.driverLongitude,
        `Ubicación del repartidor · Pedido #${entry.orderId}`,
      );
    }
    if (selected)
      addPin(selected.latitude, selected.longitude, "Dirección de entrega");
    if (points.getLayers().length)
      map.fitBounds(points.getBounds(), { padding: [25, 25], maxZoom: 14 });
  }, [delivery, deliveries, selected]);

  return (
    <div>
      <div
        ref={holder}
        className="delivery-map"
        aria-label="Mapa interactivo de entregas"
        role="application"
      />
      {onSelect && (
        <p className="small text-secondary mt-2 mb-0">
          Marca en el mapa el punto de entrega.
        </p>
      )}
    </div>
  );
}
