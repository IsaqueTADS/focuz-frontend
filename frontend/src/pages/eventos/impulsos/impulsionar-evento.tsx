import React from "react";
import {  useParams } from "react-router-dom";

import type { PlanoImpulso } from "@/@types/plano-impulso";
import { BotaoLoading } from "@/components/botao-loading";
import SelectDataHora from "@/components/select-data-hora";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useBuscarPlanosImpulso } from "@/domains/eventos/impulsos/hook/use-buscar-plano-impulso";
import { useCriarImpulso } from "@/domains/eventos/impulsos/hook/use-criar-impulso";
import Error from "@/helpers/error";
import Loading from "@/helpers/loading";




const ImpulsionarEventos = () => {
  const [dataHoraSelecionadaInico, setDataHoraSelecionadaInicio] =
    React.useState<Date | null>(null);
  const [dataHoraSelecionadaFim, setDataHoraSelecionadaFim] =
    React.useState<Date | null>(null);
  // const [impulsoPlano, setImpulsoPlano] = React.useState<PlanoImpulso | null>(null);

  const [valorPagar, setValorPagar] = React.useState<number>();
  const [dias, setDias] = React.useState<number>();
  const [impulsoEvento, setImpulsoEvento] = React.useState<{ url: string } | null>(null);
  const { eventoId } = useParams();


  const {data: dataPlanoImpulso} = useBuscarPlanosImpulso();
  const {criarImpulsoFetch, data: dataCriarImpulso, loading,error} = useCriarImpulso()
  

  React.useEffect(() => {
    if (dataHoraSelecionadaFim && dataHoraSelecionadaInico) {
      const inicio = new Date(dataHoraSelecionadaInico || "");
      const fim = new Date(dataHoraSelecionadaFim || "");
      const diferencaMS = fim.getTime() - inicio.getTime();

      const msDia = 1000 * 60 * 60 * 24;
      const dias = Math.ceil(diferencaMS / msDia);
      setDias(dias);

      const planoValor = Number(dataPlanoImpulso?.valor);

      const valorPagar = dias * planoValor;

      setValorPagar(valorPagar);
    }
  }, [dataHoraSelecionadaInico, dataHoraSelecionadaFim, dataPlanoImpulso]);

 

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    await criarImpulsoFetch(eventoId || '', dataPlanoImpulso?.id || '', String(dataHoraSelecionadaInico?.toISOString()), String(dataHoraSelecionadaFim?.toISOString()) )

  }

  React.useEffect(() => {
    
    setImpulsoEvento(dataCriarImpulso)
   
  }, [dataCriarImpulso]);

  React.useEffect(() => {
    async function redirecionarCheckout() {
      if (impulsoEvento) {
        window.location.href = impulsoEvento.url;
      }
    }

    redirecionarCheckout();
  }, [impulsoEvento]);

  console.log(impulsoEvento);

  // if (loading) return <Loading />;

  return (
    <section className="flex flex-col gap-10 p-2">
      <header className="flex h-4 w-full">
        <h1 className="mb-5 self-start text-3xl font-bold lg:mb-0">
          Impulsionar
        </h1>
      </header>

      <div className="flex justify-start">
        <form
          onSubmit={handleSubmit}
          className="flex w-auto flex-col gap-8 rounded-2xl border p-6"
        >
          <Label htmlFor="plano">Selecione o Plano de impulso</Label>
          <Select>
            <SelectTrigger id="plano" className="w-[180px]">
              <SelectValue placeholder="Selecionar plano" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={dataPlanoImpulso?.id || "."}>
                Plano unico :{" "}
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(Number(dataPlanoImpulso?.valor ))} por dia
              </SelectItem>
            </SelectContent>
          </Select>
          <div className="flex flex-col gap-2">
            <Separator />
            <h2>
              Quantidade de dias : {dias}{" "}
              {dias ? (dias === 1 ? "dia" : "dias") : ""}
            </h2>

            <p>
              Valor a pagar :{" "}
              {valorPagar &&
                new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(Number(valorPagar))}{" "}
            </p>
            <Separator />
          </div>

          <p>Selecione o tempo do impulso</p>
          <div className="flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger
                className="flex w-full items-center justify-center md:w-40"
                asChild
              >
                <Button variant="outline">
                  {dataHoraSelecionadaInico
                    ? `${dataHoraSelecionadaInico.toLocaleDateString("pt-BR")} ${dataHoraSelecionadaInico.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`
                    : "Data hora inicio "}
                </Button>
              </DialogTrigger>
              <DialogContent className="flex flex-col">
                <DialogHeader>
                  <DialogTitle>Definir Data e Hora de Início</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                  Selecione quando seu evento começará. Escolha a data no
                  calendário e defina o horário preciso para o início da
                  atividade.
                </DialogDescription>
                <SelectDataHora onChange={setDataHoraSelecionadaInicio} />
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger
                className="flex w-full items-center justify-center md:w-40"
                asChild
              >
                <Button variant="outline">
                  {dataHoraSelecionadaFim
                    ? `${dataHoraSelecionadaFim.toLocaleDateString("pt-BR")} ${dataHoraSelecionadaFim.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`
                    : "Data hora fim"}
                </Button>
              </DialogTrigger>
              <DialogContent className="flex flex-col">
                <DialogHeader>
                  <DialogTitle>Definir Data e Hora de Término</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                  Selecione quando seu evento terminará. Escolha a data no
                  calendário e defina o horário de encerramento da atividade.
                </DialogDescription>
                <SelectDataHora onChange={setDataHoraSelecionadaFim} />
              </DialogContent>
            </Dialog>
          </div>

        {loading ? (
            <BotaoLoading>Impulsionando...</BotaoLoading>
          ) : (
            <Button className="self-end">Impulsionar</Button>
          )} 
          <div className="mb-9 h-5 max-w-[300px]">
            <Error>{error}</Error>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ImpulsionarEventos;