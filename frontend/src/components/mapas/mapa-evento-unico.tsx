import React from "react";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

import type { Coordenadas } from "@/@types/geo";

interface MapaEventoUnicoProps {
  centro: Coordenadas;
}



export function MapaEventoUnico({ centro }: MapaEventoUnicoProps) {
  return (
    <MapContainer
      center={[centro.latitude, centro.longitude]}
      zoom={20}
      className="w-full h-full"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[centro.latitude, centro.longitude]} />
    </MapContainer>
  );
}
