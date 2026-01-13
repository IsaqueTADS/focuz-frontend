import { SelectCategoria } from "@/components/select-categoria";
import { SelectEstadoCidade } from "@/components/select-estado-cidade";
import { useBuscarCategorias } from "@/domains/categorias/hooks/use-buscar-categorias";

export function PaginaCriarEvento() {
  const { categorias } = useBuscarCategorias();

  console.log(categorias);

  return (
    <div className="max-w-7xl md:grid-cols-4 grid items-start grid-cols-1 gap-5 m-auto">
      <div className="">
        
          <SelectEstadoCidade />
       
       
          <SelectCategoria />
       
      </div>
    </div>
  );
}
