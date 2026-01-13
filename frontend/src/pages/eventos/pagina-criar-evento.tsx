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
    <div className="">
      <div className="">
        <SelectEstadoCidade />

        <SelectCategoria />
      </div>
      <div>
        <MapaEvento
          centro={{
            latitude: -16.8075,
            longitude: -42.3436,
          }}
          valor={local}
          aoSelecionar={setLocal}
          estado={"Minas Gerais"}
          cidade={"Virgem da Lapa"}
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
