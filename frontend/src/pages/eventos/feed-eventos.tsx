import { ListFilterPlus, Search } from "lucide-react";
import React from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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

export function FeedEventos() {
  const [abrirFiltro, setAbriFiltro] = React.useState(false);
  const [pesquisar, setPesquisar] = React.useState("");
  const [pagina, setPagina] = React.useState(1);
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
  });

  React.useEffect(() => {
    if (data.length > itemsPorPagina) {
      setTemMais(false);
    }
  }, [data]);

  return (
    <div>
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
              <SheetTitle>O que você deseja ver?</SheetTitle>
              <SheetDescription>
                Os filtros selecionados abaixo serão aplicados à pesquisa e
                definirão quais eventos serão exibidos. As escolhas permanecem
                ativas até que a página seja atualizada.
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
