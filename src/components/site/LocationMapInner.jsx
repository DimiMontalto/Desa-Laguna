import { useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export const DESA_LAGUNA_COORDS = [-8.6832637, 115.4317094];

function ResizeOnMount() {
  const map = useMap();
  useEffect(() => {
    const timer = setTimeout(() => map.invalidateSize(), 250);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
}

export default function LocationMapInner({ label }) {
  return (
    <MapContainer
      center={DESA_LAGUNA_COORDS}
      zoom={16}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <CircleMarker
        center={DESA_LAGUNA_COORDS}
        radius={26}
        pathOptions={{
          color: "#E4D3AF",
          weight: 1,
          opacity: 0.35,
          fillColor: "#E4D3AF",
          fillOpacity: 0.18,
          className: "dl-halo",
        }}
      />
      <CircleMarker
        center={DESA_LAGUNA_COORDS}
        radius={8}
        pathOptions={{ color: "#F8F6F1", weight: 1.5, fillColor: "#E4D3AF", fillOpacity: 1 }}
      >
        <Popup>{label}</Popup>
      </CircleMarker>
      <ResizeOnMount />
    </MapContainer>
  );
}