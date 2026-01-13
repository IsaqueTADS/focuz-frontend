import { useParams } from "react-router-dom";

import { MapaEventoUnico } from "@/components/mapas/mapa-evento-unico";
import { useEventoUnico } from "@/domains/eventos/hooks/use-evento-unico";

export function PaginaMapaEventoUnico() {
  const { eventoId } = useParams();
  const { evento } = useEventoUnico({ eventoId: eventoId || "" });
  

  if (!evento) return null;

  console.log(+evento.latitude)

  return (
    <div className="w-full max-w-5xl px-4 py-6 mx-auto space-y-6">
      <h1>mapa</h1>

      <div>
        <div className="bg-blue-500 h-100 w-100">
          <MapaEventoUnico
            centro={{
              latitude: +evento.latitude,
              longitude: +evento.longitude,
            }}
          />
        </div>
      </div>
    </div>
  );
}
