// components/mapas/MapaEvento.tsx
import "leaflet/dist/leaflet.css";

import { useEffect, useState } from "react";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

import type { Coordenadas } from "@/@types/geo";
import { buscarCoordenadasPorTexto } from "@/services/geocoding";

import { CentralizarMapa } from "./centralizar-mapa";

// =====================
// Tipos
// =====================
type Props = {
  centro: Coordenadas;
  valor?: Coordenadas;
  aoSelecionar: (coords: Coordenadas) => void;
  estado: string;
  cidade: string;
};

// =====================
// Captura clique no mapa
// =====================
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

// =====================
export function MapaEvento({
  centro,
  valor,
  aoSelecionar,
  estado,
  cidade,
}: Props) {
  const [posicao, setPosicao] = useState<Coordenadas | undefined>(valor);
  const [busca, setBusca] = useState("");

  // Sincroniza quando vem valor externo (ex: editar evento)
  useEffect(() => {
    setPosicao(valor);
  }, [valor]);

  async function pesquisarEndereco() {
    if (!busca.trim()) return;

    console.log(busca);

    const coords = await buscarCoordenadasPorTexto(busca, cidade, estado);

    console.log(coords);
    if (!coords) return;

    setPosicao(coords);
    aoSelecionar(coords);
  }

  return (
    <div className="space-y-2">
      {/* Pesquisa */}
      <div className="flex gap-2">
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Ex: Araçuaí, MG ou Rua tal, MG"
          className="w-full px-3 py-2 text-sm border rounded-md"
        />
        <button
          type="button"
          onClick={pesquisarEndereco}
          className="bg-primary px-4 py-2 text-sm text-white rounded-md"
        >
          Buscar
        </button>
      </div>

      {/* Mapa */}
      <div className="h-[400px] w-full overflow-hidden rounded-lg border">
        <MapContainer
          center={[centro.latitude, centro.longitude]}
          zoom={13}
          className="w-full h-full"
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <CapturarClique
            aoSelecionar={(coords) => {
              setPosicao(coords);
              aoSelecionar(coords);
            }}
          />

          {posicao && (
            <>
              <Marker position={[posicao.latitude, posicao.longitude]} />
              <CentralizarMapa posicao={posicao} />
            </>
          )}
        </MapContainer>
      </div>
    </div>
  );
}
