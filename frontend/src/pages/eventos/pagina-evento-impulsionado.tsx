import { Outlet, useParams } from "react-router-dom";

import { TabsNavegacao } from "@/components/tabs-navegacao";
import { useEventoUnicoImpulsionado } from "@/domains/eventos/hooks/use-evento-unico-impulsionado";

export function PaginaEventoImpulsionado() {
  const { eventoImpulsoId } = useParams();

  const { evento: eventoImpulsionadoUnico } = useEventoUnicoImpulsionado(
    eventoImpulsoId || ""
  );

  const abas = [
    {
      valor: "informacao_evento",
      rotaAtiva: `/eventos/impulsionado/unico/${eventoImpulsoId}`,
      para: `/eventos/impulsionado/unico/${eventoImpulsoId}`,
      label: "Informação Evento ",
    },
    {
      valor: "mapa_endereco",
      rotaAtiva: `/eventos/impulsionado/unico/${eventoImpulsoId}/evento/${eventoImpulsionadoUnico?.evento.id}/mapa`,
      para: `/eventos/impulsionado/unico/${eventoImpulsoId}/evento/${eventoImpulsionadoUnico?.evento.id}/mapa`,
      label: "Mapa Endereço",
    },
  ];

  if (!eventoImpulsionadoUnico) return null;

  return (
    <section className="flex flex-col gap-0 p-2">
      <nav className="max-w-7xl flex flex-wrap justify-between w-full mx-auto space-y-6">
        <TabsNavegacao
          abas={abas}
          className="md:mb-6 flex mb-4"
          tabsListClassName="!flex !flex-warap  !h-auto  "
        />
      </nav>

      <div>
        <Outlet />
      </div>
    </section>
  );
}
