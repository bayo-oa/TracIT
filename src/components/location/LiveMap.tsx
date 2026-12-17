"use client";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { Circle, CircleMarker, MapContainer, TileLayer, useMap } from "react-leaflet";
import type { Position } from "./LocationProvider";

function Follow({ center }: { center: [number, number] }) {
  const map = useMap();
  const [lat, lng] = center;
  useEffect(() => {
    map.panTo([lat, lng]);
  }, [map, lat, lng]);
  return null;
}

export default function LiveMap({ position }: { position: Position }) {
  const center: [number, number] = [position.latitude, position.longitude];
  return (
    <MapContainer center={center} zoom={16} className="h-72 xl:h-[32rem] w-full rounded-xl">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <Circle center={center} radius={position.accuracy} pathOptions={{ weight: 1 }} />
      <CircleMarker center={center} radius={8} pathOptions={{ color: "#fff", fillColor: "#1d5fd1", fillOpacity: 1 }} />
      <Follow center={center} />
    </MapContainer>
  );
}
