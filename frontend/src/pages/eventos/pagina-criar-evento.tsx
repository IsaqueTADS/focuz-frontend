import React from "react";

import type { Coordenadas } from "@/@types/geo";
import { MapaEvento } from "@/components/mapas/mapa-evento";
import { SelectCategoria } from "@/components/select-categoria";
import { SelectEstadoCidade } from "@/components/select-estado-cidade";
import { useBuscarCategorias } from "@/domains/categorias/hooks/use-buscar-categorias";
import { buscarEnderecoPorCoordenadas } from "@/services/reverseGeocoding";

export function PaginaCriarEvento() {
  const { categorias } = useBuscarCategorias();
  const [local, setLocal] = React.useState<Coordenadas | undefined>();
  const [enderecoTexto, setEnderecoTexto] = React.useState<string | null>(null);

  console.log(categorias);

  React.useEffect(() => {
    if (!local) return;

    buscarEnderecoPorCoordenadas(local.latitude, local.longitude)
      .then((endereco) => {
        setEnderecoTexto(endereco.enderecoCompleto ?? null);
      })
      .catch(() => {
        setEnderecoTexto(null);
      });
  }, [local]);

  return (
    <div className="max-w-7xl md:grid-cols-4 grid items-start grid-cols-1 gap-5 m-auto">
      <div className="">
        <SelectEstadoCidade />

        <SelectCategoria />
      </div>
      <div>
        <MapaEvento
          centro={{
            latitude: -16.8486,
            longitude: -42.0639,
          }}
          valor={local}
          aoSelecionar={setLocal}
        />
      </div>
      <div>
        {enderecoTexto && (
          <p className="text-muted-foreground mt-2 text-sm">
            📍 {enderecoTexto}
          </p>
        )}
      </div>
    </div>
  );
}
