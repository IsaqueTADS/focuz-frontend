import React from "react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useBuscarImpulsosUsuario } from "@/domains/usuarios/hooks/use-buscar-impulsos-usuario";

export function TabelaHistoricoEvento() {
  const [pagina, setPagina] = React.useState(1);
  const [itensPorPagina, setItensPorPagina] = React.useState(10);
  const [temMais, setTemMais] = React.useState(true);

  const { impulsos, paginaAtual, totalPaginas, loading } =
    useBuscarImpulsosUsuario({
      pagina,
      itemsPorPagina: itensPorPagina,
      setTemMais,
    });

  function irParaPagina(novaPagina: number) {
    if (novaPagina < 1 || novaPagina > totalPaginas) return;
    setPagina(novaPagina);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <select
          value={itensPorPagina}
          onChange={(e) => {
            setPagina(1);
            setItensPorPagina(Number(e.target.value));
          }}
          className="px-2 py-1 text-sm border rounded"
        >
          <option value={10}>10 por página</option>
          <option value={30}>30 por página</option>
          <option value={50}>50 por página</option>
        </select>
      </div>

      <Table className="">
        <TableCaption>Histórico de impulsos</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Evento</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Método de pagamento</TableHead>
            <TableHead className="text-right">Valor</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {loading && (
            <TableRow>
              <TableCell colSpan={4} className="text-center">
                Carregando registros...
              </TableCell>
            </TableRow>
          )}

          {!loading && impulsos.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} className="text-center">
                Nenhum registro encontrado
              </TableCell>
            </TableRow>
          )}

          {impulsos.map((impulso) => (
            <TableRow key={impulso.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <TableCell className=" max-w-55 whitespace-nowrap font-medium truncate cursor-pointer">
                    {impulso.evento.titulo}
                  </TableCell>
                </TooltipTrigger>
                <TooltipContent>{impulso.evento.titulo}</TooltipContent>
              </Tooltip>

              <TableCell>{impulso.status_pagamento}</TableCell>
              <TableCell>{impulso.metodo_pagamento}</TableCell>
              <TableCell className="text-right">
                {impulso.valor_total}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Pagination className="mt-5">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious onClick={() => irParaPagina(paginaAtual - 1)}>
              Anterior
            </PaginationPrevious>
          </PaginationItem>

          {Array.from({ length: totalPaginas })
            .slice(0, 5)
            .map((_, index) => {
              const numeroPagina = index + 1;
              return (
                <PaginationItem key={numeroPagina}>
                  <PaginationLink
                    isActive={numeroPagina === paginaAtual}
                    onClick={() => irParaPagina(numeroPagina)}
                  >
                    {numeroPagina}
                  </PaginationLink>
                </PaginationItem>
              );
            })}

          {totalPaginas > 5 && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}

          <PaginationItem>
            <PaginationNext onClick={() => irParaPagina(paginaAtual + 1)}>
              Próxima
            </PaginationNext>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
