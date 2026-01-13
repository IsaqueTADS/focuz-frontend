import React from "react";

import type { CidadeEstado } from "@/@types/cidades";
import type { Coordenadas } from "@/@types/geo";
import { MapaEvento } from "@/components/mapas/mapa-evento";
import { SelectCategoria } from "@/components/select-categoria";
import { SelectEstadoCidade } from "@/components/select-estado-cidade";
import { buscarCoordenadasCidade } from "@/services/geocoding";
import { buscarEnderecoPorCoordenadas } from "@/services/reverseGeocoding";

export function PaginaCriarEvento() {
  const [local, setLocal] = React.useState<Coordenadas | undefined>();
  const [enderecoTexto, setEnderecoTexto] = React.useState<string | null>(null);
  const [cidade, setCidade] = React.useState<CidadeEstado | null>(null);
  const [coordenadas, setCoordenadas] = React.useState<Coordenadas | null>(
    null
  );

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

  React.useEffect(() => {
    if (!cidade) return;

    buscarCoordenadasCidade(cidade.nome, cidade.estado.nome).then((res) =>
      setCoordenadas(res ?? null)
    );
  }, [cidade]);

  return (
    <div className="">
      <div className="">
        <SelectEstadoCidade onCidadeChange={setCidade} />

        <SelectCategoria />
      </div>
      <div className="h-10">
        {cidade && coordenadas && (
          <MapaEvento
            centro={{
              latitude: coordenadas?.latitude,
              longitude: coordenadas?.longitude,
            }}
            valor={local}
            aoSelecionar={setLocal}
            estado={cidade?.nome}
            cidade={cidade?.nome}
          />
        )}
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
