// components/mapas/MapaEvento.tsx
import "leaflet/dist/leaflet.css";

import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

import type { Coordenadas } from "@/@types/geo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  const [aberto, setAberto] = useState(false);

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

  const formatarCoordenadas = (coords?: Coordenadas) => {
    if (!coords) return "Nenhuma localização selecionada";
    return `${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}`;
  };

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-start text-left font-normal"
          type="button"
        >
          <MapPin className="mr-2 h-4 w-4 flex-shrink-0" />
          <div className="flex flex-col gap-0.5 overflow-hidden">
            <span className="text-sm font-medium">
              {posicao ? "Localização selecionada" : "Selecionar localização"}
            </span>
            <span className="text-xs text-muted-foreground truncate">
              {formatarCoordenadas(posicao)}
            </span>
          </div>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-6xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-4">
          <DialogTitle>Selecionar Localização do Evento</DialogTitle>
          <DialogDescription>
            Clique no mapa para marcar a localização ou pesquise por endereço
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 flex flex-col gap-4 px-6 pb-6 overflow-hidden">
          {/* Campo de Pesquisa */}
          <div className="space-y-2">
            <Label htmlFor="busca-endereco">Pesquisar Endereço</Label>
            <div className="flex gap-2">
              <Input
                id="busca-endereco"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder={`Ex: ${cidade}, ${estado} ou Rua tal, ${estado}`}
                className="flex-1"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    pesquisarEndereco();
                  }
                }}
              />
              <Button type="button" onClick={pesquisarEndereco}>
                Buscar
              </Button>
            </div>
          </div>

          {/* Mapa */}
          <div className="flex-1 rounded-lg border overflow-hidden min-h-0">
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

          {/* Informações da Localização */}
          {posicao && (
            <div className="rounded-lg border bg-muted/50 p-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="text-sm font-medium">Localização Selecionada</p>
                  <div className="flex flex-col sm:flex-row sm:gap-4 text-xs text-muted-foreground">
                    <span>Latitude: {posicao.latitude.toFixed(6)}</span>
                    <span>Longitude: {posicao.longitude.toFixed(6)}</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAberto(false)}
                >
                  Confirmar
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}