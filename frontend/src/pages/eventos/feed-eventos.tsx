import { ListFilterPlus, Search } from "lucide-react";
import React from "react";

import type { StatusEventos } from "@/@types/eventos";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useEventos } from "@/domains/eventos/hooks/useEventos";
import Loading from "@/helpers/loading";
import { useIsMobile } from "@/hooks/use-mobile";

import { Feed } from "./feed";

export function FeedEventos({ usuarioId }: { usuarioId?: string }) {
  const [abrirFiltro, setAbriFiltro] = React.useState(false);
  const [pesquisar, setPesquisar] = React.useState("");
  const [pagina, setPagina] = React.useState(1);
  const [statusEvento, setStatusEvento] = React.useState<StatusEventos>("todos");

  const [temMais, setTemMais] = React.useState(true);
  const isMobile = useIsMobile();

  const itemsPorPagina = 8;

  React.useEffect(() => {
    setPagina(1);
    setTemMais(true);
  }, [pesquisar]);

  React.useEffect(() => {
    if (!temMais) return;

    let esperando = false;

    function scrollInfinito() {
      const scrollElement = document.documentElement || document.body;
      const scroll = scrollElement.scrollTop;
      const altura = scrollElement.scrollHeight - window.innerHeight;

      if (scroll > altura * 0.65 && !esperando) {
        setPagina((pagina) => pagina + 1);
        esperando = true;
        setTimeout(() => (esperando = false), 500);
      }
    }

    window.addEventListener("wheel", scrollInfinito);
    window.addEventListener("scroll", scrollInfinito);

    return () => {
      window.removeEventListener("wheel", scrollInfinito);
      window.removeEventListener("scroll", scrollInfinito);
    };
  }, [temMais]);

  const { data, loading } = useEventos({
    pagina: pagina,
    titulo: pesquisar,
    itemsPorPagina,
    statusEvento,
    usuarioId
  });

  React.useEffect(() => {
    if (data.length > itemsPorPagina) {
      setTemMais(false);
    }
  }, [data]);

  return (
    <div>
      {/* <h2 className="mb-4 text-xl font-semibold">{tituloPagina}</h2> */}

      <div className="flex flex-col gap-4">
        <div className=" flex flex-row justify-between p-2">
          <div className="relative w-64">
            <Search className="left-3 top-1/2 text-muted-foreground absolute w-4 h-4 -translate-y-1/2" />
            <Input
              value={pesquisar}
              onChange={({ currentTarget }) =>
                setPesquisar(currentTarget.value)
              }
              placeholder="Buscar..."
              className="pl-9"
            />
          </div>
          <Button onClick={() => setAbriFiltro((prev) => !prev)}>
            {!isMobile && "Filtro"}
            <ListFilterPlus />
          </Button>
        </div>
        <Sheet open={abrirFiltro} onOpenChange={setAbriFiltro}>
          <SheetContent>
            <SheetHeader>
              <SheetTitle className="text-2xl">Filters</SheetTitle>
              <Separator />
              <SheetDescription>
                <div className="flex flex-col gap-2">
                  <span>Status Evento</span>
                  <Select value={statusEvento} onValueChange={setStatusEvento}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="futuro">Futuro</SelectItem>
                      <SelectItem value="passado">Passado</SelectItem>
                      <SelectItem value="agora">Agora</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Card className="min-h-screen">
          <Feed eventos={data} />
          {loading && <Loading />}
        </Card>
      </div>
    </div>
  );
}
