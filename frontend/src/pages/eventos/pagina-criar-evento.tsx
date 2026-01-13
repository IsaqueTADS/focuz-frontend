import React from "react";

import type { CidadeEstado } from "@/@types/cidades";
import type { Coordenadas } from "@/@types/geo";
import { MapaEvento } from "@/components/mapas/mapa-evento";
import { SelectCategoria } from "@/components/select-categoria";
import SelectDataHora from "@/components/select-data-hora";
import { SelectEstadoCidade } from "@/components/select-estado-cidade";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import useForm from "@/hooks/use-form";
import { buscarCoordenadasCidade } from "@/services/geocoding";
import { buscarEnderecoPorCoordenadas } from "@/services/reverseGeocoding";

import Error from "../../helpers/error";

export function PaginaCriarEvento() {
  const [local, setLocal] = React.useState<Coordenadas | undefined>();
  const [enderecoTexto, setEnderecoTexto] = React.useState<string | null>(null);
  const [cidade, setCidade] = React.useState<CidadeEstado | null>(null);

  const [imagem, setImagem] = React.useState<ImagemState>();
  const [pago, setPago] = React.useState(false);
  const [categoria, setCategoria] = React.useState("");
  const [coordenadas, setCoordenadas] = React.useState<Coordenadas | null>(
    null
  );

  const [descricao, setDescricao] = React.useState("");
  const tituloForm = useForm("obrigatorio");

  const telefoneForm = useForm("telefone");
  const emailForm = useForm("email");
  const instagram = useForm("instagram");

  const [dataHoraSelecionadaInico, setDataHoraSelecionadaInicio] =
    React.useState<Date | null>(null);
  const [dataHoraSelecionadaFim, setDataHoraSelecionadaFim] =
    React.useState<Date | null>(null);

  React.useEffect(() => {
    if (!local) return;

    buscarEnderecoPorCoordenadas(local.latitude, local.longitude)
      .then((endereco) => {
        setEnderecoTexto(endereco.enderecoCompleto ?? null);
      })
      .catch(() => {
        setEnderecoTexto(null);
      });
  }, [local]);

  React.useEffect(() => {
    if (!cidade) return;

    buscarCoordenadasCidade(cidade.nome, cidade.estado.nome).then((res) =>
      setCoordenadas(res ?? null)
    );
  }, [cidade]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const formData = new FormData();
    if (
      imagem?.arquivo &&
      dataHoraSelecionadaInico &&
      dataHoraSelecionadaFim &&
      cidade &&
      coordenadas
    ) {
      formData.append("banner_evento", imagem?.arquivo || "");
      formData.append("titulo", titulo);
      formData.append("descricao", descricao);
      formData.append("isEventoPago", pago.toString());
      formData.append(
        "dataHoraInicio",
        dataHoraSelecionadaInico?.toISOString()
      );
      formData.append("dataHoraFim", dataHoraSelecionadaFim?.toISOString());
      formData.append("latitude", coordenadas?.latitude.toString());
      formData.append("longitude", coordenadas?.longitude.toString());
      formData.append("categoriaEventoId", categoria);
      formData.append("cidadeId", cidade.id);
    }
  }

  return (
    <div className="">
      <Card>
        <form
          className="bg-card rounded-2xl flex flex-col w-full max-w-md gap-5 p-5 border"
          onSubmit={handleSubmit}
        >
          <Label htmlFor="titulo">Titulo</Label>
          <Input
            id="titulo"
            onChange={tituloForm.onChange}
            onBlur={tituloForm.onBlur}
            value={tituloForm.value}
            className="flex-grow"
            maxLength={60}
          />
          <Label htmlFor="descricao">Descrição</Label>
          <Textarea
            id="descricao"
            className="h-40 resize-none"
            value={descricao}
            onChange={({ target }) => setDescricao(target.value)}
            required
            maxLength={400}
          />

          <div className="flex flex-col gap-2">
            <Separator />
            <p>Forma de contato:</p>

            {/* Telefone */}
            <Label>Telefone</Label>
            <Input
              type="text"
              placeholder="(11) 91234-5678"
              onChange={telefoneForm.onChange}
              onBlur={telefoneForm.onBlur}
              value={telefoneForm.value}
            />
            <div style={{ minHeight: "1.5em" }}>
              <Error>{telefoneForm.error}</Error>
            </div>

            {/* Email */}
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="exemplo@email.com"
              onChange={emailForm.onChange}
              onBlur={emailForm.onBlur}
              value={emailForm.value}
            />
            <div style={{ minHeight: "1.5em" }}>
              <Error>{emailForm.error}</Error>
            </div>

            {/* Instagram */}
            <Label>Instagram</Label>
            <Input
              type="text"
              placeholder="@usuario"
              onChange={instagram.onChange}
              onBlur={instagram.onBlur}
              value={instagram.value}
            />
            <div style={{ minHeight: "1.5em" }}>
              <Error>{instagram.error}</Error>
            </div>
          </div>
          <Separator />

          <Label>Escolha onde o evento vai ocorrer</Label>

          <div>
            <SelectEstadoCidade onCidadeChange={setCidade} />

            <SelectCategoria onCategoriaChange={setCategoria} />
          </div>
          <div className="">
            {/* só aparece o mapa se escolher cidade */}
          </div> 
          <div className="h-10">
            {cidade && coordenadas && (
              <MapaEvento
                centro={{
                  latitude: coordenadas?.latitude,
                  longitude: coordenadas?.longitude,
                }}
                valor={local}
                aoSelecionar={setLocal}
                estado={cidade?.nome}
                cidade={cidade?.nome}
              />
            )}
            <div>
              {enderecoTexto && (
                <p className="text-muted-foreground mt-2 text-sm">
                  📍 {enderecoTexto}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Input
              type="checkbox"
              id="pago"
              className="w-4 h-4 border-2 rounded"
              checked={pago}
              onChange={({ target }) => setPago(target.checked)}
            />
            <Label htmlFor="pago" className="text-sm cursor-pointer">
              Marque se o evento for pago
            </Label>
          </div>

          <div className="flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger
                className="md:w-40 flex items-center justify-center w-full"
                asChild
              >
                <Button variant="outline">
                  {dataHoraSelecionadaInico
                    ? `${dataHoraSelecionadaInico.toLocaleDateString(
                        "pt-BR"
                      )} ${dataHoraSelecionadaInico.toLocaleTimeString(
                        "pt-BR",
                        { hour: "2-digit", minute: "2-digit" }
                      )}`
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
                className="md:w-40 flex items-center justify-center w-full"
                asChild
              >
                <Button variant="outline">
                  {dataHoraSelecionadaFim
                    ? `${dataHoraSelecionadaFim.toLocaleDateString(
                        "pt-BR"
                      )} ${dataHoraSelecionadaFim.toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}`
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
          <Input
            type="file"
            className="md:w-auto flex self-start w-full"
            required
            onChange={({ target }) => {
              setImagem({
                vizualizacao: target.files?.[0]
                  ? URL.createObjectURL(target.files[0])
                  : "",
                arquivo: target.files?.[0] || null,
              });
            }}
          />

          {/* {loading ? <ButtonLoading /> : <Button type="submit">Enviar</Button>}
          <div className="h-4">
            <Error>{error}</Error>
          </div> */}
        </form>
        
      </Card>

      {/* imagem previw abaixo */}

      <div>
           {imagem?.vizualizacao && (
          <div
            style={{ backgroundImage: `url("${imagem.vizualizacao}")` }}
            className="lg:h-autolg:w-auto block h-70 w-80 self-center rounded-2xl bg-cover bg-center p-2 sm:h-100 sm:w-110"
          ></div>
        )}
      </div>
    </div>
  );
}
