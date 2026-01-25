import { Calendar, Clock, DollarSign, Rocket, TrendingUp } from "lucide-react";
import React from "react";
import { useParams } from "react-router-dom";

import { BotaoLoading } from "@/components/botao-loading";
import SelectDataHora from "@/components/select-data-hora";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

const ImpulsionarEventos = () => {
  const [dataHoraSelecionadaInicio, setDataHoraSelecionadaInicio] =
    React.useState<Date | null>(null);
  const [dataHoraSelecionadaFim, setDataHoraSelecionadaFim] =
    React.useState<Date | null>(null);
  const [valorPagar, setValorPagar] = React.useState<number>();
  const [dias, setDias] = React.useState<number>();
  const [impulsoEvento, setImpulsoEvento] = React.useState<{ url: string } | null>(null);
  const [planoSelecionado, setPlanoSelecionado] = React.useState<string>("");
  const [clicou, setClicou] = React.useState(false);
  
  const { eventoId } = useParams();
  const { data: dataPlanoImpulso } = useBuscarPlanosImpulso();
  const { criarImpulsoFetch, data: dataCriarImpulso, loading, error } = useCriarImpulso();

  // Encontra o plano selecionado
  const planoAtual = planoSelecionado ? dataPlanoImpulso : null;

  React.useEffect(() => {
    if (dataHoraSelecionadaFim && dataHoraSelecionadaInicio && planoAtual) {
      const inicio = new Date(dataHoraSelecionadaInicio || "");
      const fim = new Date(dataHoraSelecionadaFim || "");
      const diferencaMS = fim.getTime() - inicio.getTime();

      const msDia = 1000 * 60 * 60 * 24;
      const dias = Math.ceil(diferencaMS / msDia);
      setDias(dias);

      const planoValor = Number(planoAtual?.valor);
      const valorPagar = dias * planoValor;

      setValorPagar(valorPagar);
      setClicou(false)
    }
  }, [dataHoraSelecionadaInicio, dataHoraSelecionadaFim, planoAtual]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setClicou(true)
    await criarImpulsoFetch(
      eventoId || "",
      planoSelecionado || "",
      String(dataHoraSelecionadaInicio?.toISOString()),
      String(dataHoraSelecionadaFim?.toISOString())
    );
  }

  React.useEffect(() => {
    setImpulsoEvento(dataCriarImpulso);
  }, [dataCriarImpulso]);

  React.useEffect(() => {
    async function redirecionarCheckout() {
      if (impulsoEvento) {
        window.location.href = impulsoEvento.url;
      }
    }

    redirecionarCheckout();
  }, [impulsoEvento]);

  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(valor);
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Cabeçalho */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Impulsionar Evento
              </h1>
              <p className="text-muted-foreground">
                Aumente o alcance do seu evento e apareça em destaque
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Card de Plano */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-primary" />
                Plano de Impulso
              </CardTitle>
              <CardDescription>
                Selecione o plano que melhor se adequa às suas necessidades
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="plano">Plano Selecionado</Label>
                <Select value={planoSelecionado} onValueChange={setPlanoSelecionado}>
                  <SelectTrigger id="plano" className="w-full">
                    <SelectValue placeholder="Selecione um plano" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={dataPlanoImpulso?.id || "."}>
                      Plano Único - {formatarMoeda(Number(dataPlanoImpulso?.valor))} por dia
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {planoSelecionado && (
                <div className="rounded-lg bg-muted/50 p-4 border">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Benefícios:</strong> Seu evento aparecerá em destaque na página inicial e terá prioridade nos resultados de busca.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Card de Período */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Período do Impulso
              </CardTitle>
              <CardDescription>
                Defina quando o impulso começará e terminará
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Data e Hora de Início</Label>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                        disabled={!planoSelecionado}
                      >
                        <Clock className="mr-2 h-4 w-4" />
                        {dataHoraSelecionadaInicio
                          ? `${dataHoraSelecionadaInicio.toLocaleDateString("pt-BR")} ${dataHoraSelecionadaInicio.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`
                          : "Selecionar data e hora"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Definir Data e Hora de Início</DialogTitle>
                        <DialogDescription>
                          Selecione quando o impulso começará
                        </DialogDescription>
                      </DialogHeader>
                      <SelectDataHora onChange={setDataHoraSelecionadaInicio} />
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-2">
                  <Label>Data e Hora de Término</Label>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                        disabled={!planoSelecionado}
                      >
                        <Clock className="mr-2 h-4 w-4" />
                        {dataHoraSelecionadaFim
                          ? `${dataHoraSelecionadaFim.toLocaleDateString("pt-BR")} ${dataHoraSelecionadaFim.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`
                          : "Selecionar data e hora"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Definir Data e Hora de Término</DialogTitle>
                        <DialogDescription>
                          Selecione quando o impulso terminará
                        </DialogDescription>
                      </DialogHeader>
                      <SelectDataHora onChange={setDataHoraSelecionadaFim} />
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {!planoSelecionado && (
                <p className="text-sm text-muted-foreground text-center">
                  Selecione um plano primeiro para definir o período
                </p>
              )}
            </CardContent>
          </Card>

          {/* Card de Resumo */}
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Resumo do Impulso
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Duração do impulso</span>
                  <span className="text-sm font-medium">
                    {dias ? `${dias} ${dias === 1 ? "dia" : "dias"}` : "—"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Valor por dia</span>
                  <span className="text-sm font-medium">
                    {planoAtual?.valor ? formatarMoeda(Number(planoAtual.valor)) : "—"}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold">Total a pagar</span>
                  <span className="text-xl font-bold text-primary">
                    {valorPagar ? formatarMoeda(valorPagar) : "—"}
                  </span>
                </div>
              </div>

              {planoSelecionado && (
                <div className="rounded-lg bg-primary/10 p-4 border border-primary/20">
                  <p className="text-sm text-primary font-medium text-center">
                    Você será redirecionado para o pagamento após confirmar
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Erro */}
          <div className="min-h-5">
            <Error>{error}</Error>
          </div>

          {/* Botões */}
          <div className="flex flex-col-reverse sm:flex-row gap-3 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => window.history.back()}
              className="w-full sm:w-auto"
              disabled={loading}
            >
              Cancelar
            </Button>

            {loading ? (
              <BotaoLoading className="w-full sm:flex-1">
                Processando impulso...
              </BotaoLoading>
            ) : (
              <Button
                type="submit"
                className="w-full sm:flex-1"
                disabled={!planoSelecionado || !dataHoraSelecionadaInicio || !dataHoraSelecionadaFim || clicou }
              >
                <Rocket className="h-4 w-4 mr-2" />
                Confirmar e Pagar
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ImpulsionarEventos;