import { Outlet, useParams } from "react-router-dom";

import { TabsNavegacao } from "@/components/tabs-navegacao";
import { useUsuario } from "@/contexts/usuario-context";
import { useBuscarEventoUnicoImpulsionado } from "@/domains/eventos/hooks/use-buscar-evento-unico-impulsionado";

export function PaginaEventoImpulsionado() {
  const { eventoImpulsoId } = useParams();

  const { evento: eventoImpulsionadoUnico } = useBuscarEventoUnicoImpulsionado(
    eventoImpulsoId || ""
  );
  const { data } = useUsuario();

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
    {
      valor: "info_evento_impulsionado",
      rotaAtiva: `/eventos/impulsionado/unico/${eventoImpulsoId}/evento/${eventoImpulsionadoUnico?.evento.id}/info`,
      para: `/eventos/impulsionado/unico/${eventoImpulsoId}/evento/${eventoImpulsionadoUnico?.evento.id}/info`,
      label: "Banner Impulso",
      mostrar: !!(data && data.id === eventoImpulsionadoUnico?.evento.usuario_id) ,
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
