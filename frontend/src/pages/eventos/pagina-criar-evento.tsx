import { SelectEstadoCidade } from "@/components/select-estado-cidade";
import { useBuscarCidadesPorEstado } from "@/domains/cidades/hooks/use-buscar-cidades-por-estado";
import { useBuscarEstados } from "@/domains/estados/hooks/use-buscar-estados";

export function PaginaCriarEvento() {
  const { estados } = useBuscarEstados();
  const { cidades } = useBuscarCidadesPorEstado(
    "8c93585f-42f9-4627-98d7-90e16aab06d6"
  );

  console.log(cidades);
  console.log(estados);
  return (
    <div className="max-w-7xl md:grid-cols-4 grid items-start grid-cols-1 gap-5 m-auto">

      <SelectEstadoCidade />



    </div>
  );
}
