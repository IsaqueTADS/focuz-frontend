import React from "react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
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
import { cn } from "@/lib/utils";
import { formartarData, formatarDataHora } from "@/utils/formatar-data";

function formatarMoedaBRL(valor: unknown) {
  const n = typeof valor === "number" ? valor : Number(valor);
  if (Number.isNaN(n)) return "—";
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function badgeStatusPagamento(status: string) {
  const s = (status || "").toLowerCase();
  if (s.includes("pago") || s.includes("aprov")) return "success";
  if (s.includes("pend") || s.includes("aguard")) return "warning";
  if (s.includes("cancel") || s.includes("reprov") || s.includes("falh"))
    return "destructive";
  return "secondary";
}

function situacaoPorDataFim(dataFim: unknown) {
  if (!dataFim) return { label: "—", variant: "secondary" as const };

  const fim = new Date(String(dataFim));
  if (Number.isNaN(fim.getTime()))
    return { label: "—", variant: "secondary" as const };

  const agora = new Date();

  if (fim.getTime() >= agora.getTime()) {
    return { label: "Ativo", variant: "success" as const };
  }

  return { label: "Expirado", variant: "destructive" as const };
}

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

  const inicioLista = (paginaAtual - 1) * itensPorPagina + 1;
  const fimLista = Math.min(
    paginaAtual * itensPorPagina,
    inicioLista - 1 + impulsos.length
  );

  // agora são 8 colunas
  const COLS = 8;

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="gap-2">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle>Histórico de impulsos</CardTitle>
            <CardDescription>
              Acompanhe status, método, valores e datas dos seus impulsos.
            </CardDescription>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Itens:</span>
            <select
              value={itensPorPagina}
              onChange={(e) => {
                setPagina(1);
                setItensPorPagina(Number(e.target.value));
              }}
              className="h-9 rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value={10}>10</option>
              <option value={30}>30</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="overflow-hidden rounded-xl border">
          <Table>
            <TableCaption className="sr-only">
              Histórico de impulsos
            </TableCaption>

            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="w-[28%]">Evento</TableHead>
                <TableHead className="w-[12%]">Pagamento</TableHead>
                <TableHead className="w-[12%]">Método</TableHead>
                <TableHead className="w-[10%] text-right">Valor</TableHead>
                <TableHead className="w-[10%] text-right">Início</TableHead>
                <TableHead className="w-[10%] text-right">Fim</TableHead>
                <TableHead className="w-[10%]">Situação</TableHead>
                <TableHead className="w-[8%] text-right">Criado em</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading &&
                Array.from({ length: 6 }).map((_, i) => (
                  <TableRow key={i} className="hover:bg-transparent">
                    <TableCell>
                      <Skeleton className="h-4 w-[70%]" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-28" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Skeleton className="ml-auto h-4 w-24" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Skeleton className="ml-auto h-4 w-28" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Skeleton className="ml-auto h-4 w-28" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-20" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Skeleton className="ml-auto h-4 w-24" />
                    </TableCell>
                  </TableRow>
                ))}

              {!loading && impulsos.length === 0 && (
                <TableRow>
                  <TableCell colSpan={COLS} className="py-10 text-center">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">
                        Nenhum registro encontrado
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Quando você impulsionar eventos, eles vão aparecer aqui.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}

              {!loading &&
                impulsos.map((impulso) => {
                  const situacao = situacaoPorDataFim(impulso.data_hora_fim);

                  return (
                    <TableRow
                      key={impulso.id}
                      className="transition-colors hover:bg-muted/40"
                    >
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TableCell className="max-w-0 cursor-pointer font-medium">
                            <Link
                              to={`/eventos/impulsionado/unico/${impulso.id}/evento/${impulso.evento.id}/info`}
                              className="block truncate hover:underline"
                            >
                              {impulso.evento.titulo}
                            </Link>
                          </TableCell>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          {impulso.evento.titulo}
                        </TooltipContent>
                      </Tooltip>

                      <TableCell>
                        <Badge
                          variant={
                            badgeStatusPagamento(
                              String(impulso.status_pagamento)
                            ) as any
                          }
                          className={cn(
                            "capitalize",
                            badgeStatusPagamento(
                              String(impulso.status_pagamento)
                            ) === "success" &&
                              "bg-emerald-600 text-white hover:bg-emerald-600/90"
                          )}
                        >
                          {String(impulso.status_pagamento)}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-muted-foreground">
                        {String(impulso.metodo_pagamento)}
                      </TableCell>

                      <TableCell className="tabular-nums text-right">
                        {formatarMoedaBRL(impulso.valor_total)}
                      </TableCell>

                      <TableCell className="tabular-nums whitespace-nowrap text-right text-muted-foreground">
                        {formatarDataHora(impulso.data_hora_inicio)}
                      </TableCell>

                      <TableCell className="tabular-nums whitespace-nowrap text-right text-muted-foreground">
                        {formatarDataHora(impulso.data_hora_fim)}
                      </TableCell>

                      <TableCell>
                        <Badge
                          variant={situacao.variant as any}
                          className={cn(
                            situacao.variant === "success" &&
                              "bg-emerald-600 text-white hover:bg-emerald-600/90"
                          )}
                        >
                          {situacao.label}
                        </Badge>
                      </TableCell>

                      <TableCell className="tabular-nums whitespace-nowrap text-right text-muted-foreground">
                        {formartarData(impulso.criado_em)}
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {loading || impulsos.length === 0 ? (
              "—"
            ) : (
              <>
                Mostrando{" "}
                <span className="font-medium text-foreground">{inicioLista}</span>
                –
                <span className="font-medium text-foreground">{fimLista}</span>
                {temMais || totalPaginas > 1 ? (
                  <>
                    {" "}
                    • página{" "}
                    <span className="font-medium text-foreground">
                      {paginaAtual}
                    </span>{" "}
                    de{" "}
                    <span className="font-medium text-foreground">
                      {totalPaginas}
                    </span>
                  </>
                ) : null}
              </>
            )}
          </p>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => irParaPagina(paginaAtual - 1)}
                  className={cn(
                    paginaAtual <= 1 && "pointer-events-none opacity-50"
                  )}
                >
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
                <PaginationNext
                  onClick={() => irParaPagina(paginaAtual + 1)}
                  className={cn(
                    paginaAtual >= totalPaginas &&
                      "pointer-events-none opacity-50"
                  )}
                >
                  Próxima
                </PaginationNext>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </CardContent>
    </Card>
  );
}
