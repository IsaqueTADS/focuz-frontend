import { useBuscarEstados } from "@/domains/estados/hooks/use-buscar-estados";

export function PaginaCriarEvento() {
  const { estados } = useBuscarEstados();

  console.log(estados);
  return (
    <div className="max-w-7xl md:grid-cols-4 grid items-start grid-cols-1 gap-5 m-auto"></div>
  );
}
