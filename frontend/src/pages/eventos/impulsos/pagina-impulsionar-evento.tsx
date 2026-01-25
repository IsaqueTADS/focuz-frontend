import { ImagePlus, Rocket, Trash2 } from "lucide-react";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import type { ImagemState } from "@/@types/imagem";
import { BotaoLoading } from "@/components/botao-loading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUsuario } from "@/contexts/usuario-context";
import { useAtualizarBannerEventoImpulsionado } from "@/domains/eventos/impulsos/hook/use-atualizar-banner-evento-impulsionado";
import Error from "@/helpers/error";

export function PaginaImpulsarEvento() {
  const [imagem, setImagem] = React.useState<ImagemState>();
  const { impulsoEventoId } = useParams();
  const navigate = useNavigate();
  const { data: usuario } = useUsuario();
  const inputFileRef = React.useRef<HTMLInputElement>(null);

  const { atualizarBannerEventoImpulsionadoFetch, error, loading } =
    useAtualizarBannerEventoImpulsionado();

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const formData = new FormData();
    formData.append("banner_evento_impulso", imagem?.arquivo || "");

    await atualizarBannerEventoImpulsionadoFetch(
      formData,
      impulsoEventoId || ""
    );

    // navigate(`/eventos/impulsionado/${usuario?.id}`);
  }

  return (
    <div className="container max-w-6xl mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Cabeçalho */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Rocket className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Editar Impulso do Evento
              </h1>
              <p className="text-muted-foreground">
                Atualize o banner do seu evento impulsionado
              </p>
            </div>
          </div>
        </div>

        {/* Grid de conteúdo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card do formulário */}
          <Card>
            <CardHeader>
              <CardTitle>Banner do Impulso</CardTitle>
              <CardDescription>
                Envie uma imagem chamativa para destacar seu evento
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="arquivo">Selecionar Banner</Label>
                  <Input
                    ref={inputFileRef}
                    type="file"
                    name="arquivo"
                    id="arquivo"
                    accept="image/*"
                    className="hidden"
                    onChange={({ target }) => {
                      setImagem({
                        vizualizacao: target.files?.[0]
                          ? URL.createObjectURL(target.files[0])
                          : "",
                        arquivo: target.files?.[0] || null,
                      });
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => inputFileRef.current?.click()}
                    className="w-full"
                  >
                    <ImagePlus className="h-4 w-4 mr-2" />
                    {imagem?.arquivo ? "Alterar Banner" : "Adicionar Banner"}
                  </Button>
                </div>

                <div className="rounded-lg bg-muted/50 p-4 border">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Importante:</strong>{" "}
                    Você poderá trocar o banner do evento depois caso deseje,
                    enquanto o impulso estiver ativo.
                  </p>
                </div>

                <div className="min-h-5">
                  <e>{error}</e>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                    className="w-full sm:w-auto"
                    disabled={loading}
                  >
                    Cancelar
                  </Button>

                  {loading ? (
                    <BotaoLoading className="w-full sm:flex-1">
                      Enviando...
                    </BotaoLoading>
                  ) : (
                    <Button
                      type="submit"
                      className="w-full sm:flex-1"
                      disabled={!imagem?.arquivo}
                    >
                      <Rocket className="h-4 w-4 mr-2" />
                      Atualizar Impulso
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Card de preview */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Pré-visualização</CardTitle>
              <CardDescription>
                Veja como seu banner ficará
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
              {imagem?.vizualizacao ? (
                <div className="relative w-full h-full min-h-[400px] rounded-lg overflow-hidden border group">
                  <img
                    src={imagem.vizualizacao}
                    alt="Preview do banner"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => setImagem(undefined)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Remover
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg w-full min-h-[400px]">
                  <ImagePlus className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Nenhum banner selecionado
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Adicione uma imagem para ver a pré-visualização
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Card de informações adicionais */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dicas para um banner efetivo</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Use imagens de alta qualidade (mínimo 1200x630 pixels)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Adicione texto chamativo e fácil de ler</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Destaque as informações principais (data, local, horário)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">•</span>
                <span>Use cores que chamem atenção mas mantenham a harmonia</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}