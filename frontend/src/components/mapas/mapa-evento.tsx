// components/MapaEvento.tsx
import "leaflet/dist/leaflet.css";

import { useEffect, useState } from "react";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

import type { Coordenadas } from "@/@types/geo";

type Props = {
  centro: Coordenadas;
  valor?: Coordenadas;
  aoSelecionar: (coords: Coordenadas) => void;
};

function CapturarClique({
  aoSelecionar,
}: {
  aoSelecionar: (c: Coordenadas) => void;
}) {
  useMapEvents({
    click(evento) {
      aoSelecionar({
        latitude: evento.latlng.lat,
        longitude: evento.latlng.lng,
      });
    },
  });

  return null;
}

export function MapaEvento({ centro, valor, aoSelecionar }: Props) {
  const [posicao, setPosicao] = useState<Coordenadas | undefined>(valor);

  useEffect(() => {
    setPosicao(valor);
  }, [valor]);

  return (
    <div className="h-100 w-full overflow-hidden border rounded-lg">
      <MapContainer
        center={[centro.latitude, centro.longitude]}
        zoom={13}
        className="w-full h-full"
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <CapturarClique
          aoSelecionar={(coords) => {
            setPosicao(coords);
            aoSelecionar(coords);
          }}
        />

        {posicao && <Marker position={[posicao.latitude, posicao.longitude]} />}
      </MapContainer>
    </div>
  );
}
