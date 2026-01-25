import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import type { ImagemState } from "@/@types/imagem";
import { BotaoLoading } from "@/components/botao-loading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUsuario } from "@/contexts/usuario-context";
import { useAtualizarBannerEventoImpulsionado } from "@/domains/eventos/impulsos/hook/use-atualizar-banner-evento-impulsionado";
import Error from "@/helpers/error";

export function PaginaImpulsarEvento() {
 
  const [imagem, setImagem] = React.useState<ImagemState>();
  const { impulsoEventoId } = useParams();
  const navigate = useNavigate();
  const {data: usuario} = useUsuario()

  const {atualizarBannerEventoImpulsionadoFetch, error, loading} = useAtualizarBannerEventoImpulsionado()


  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const formData = new FormData();
    formData.append("banner_evento_impulso", imagem?.arquivo || "");

    await  atualizarBannerEventoImpulsionadoFetch(formData, impulsoEventoId || '')


    // navigate(`/eventos/impulsionado/${usuario?.id}`);
   
  }
  return (
    <section className="flex flex-col gap-10 p-2">
      <header className="flex h-4 w-full">
        <h1 className="mb-5 self-start text-xl font-bold sm:text-3xl lg:mb-0">
          Editar Impulso
        </h1>
      </header>
      <div className="flex gap-3">
        <form
          onSubmit={handleSubmit}
          className="flex w-auto flex-col gap-8 rounded-2xl border p-6"
        >
          <Label htmlFor="arquivo">Envie o banner para o impulso</Label>
          <Input
            type="file"
            name="arquivo"
            id="arquivo"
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
          {loading ? (
            <BotaoLoading>Enviando...</BotaoLoading>
          ) : (
            <Button type="submit" className="self-end">
              Enviar
            </Button>
          )}

        <p>Voce podera trocar o banner do evento depois caso deseje enqaunto o impulso estiver em</p>


          <div className="mb-9 h-5 max-w-[300px]">
            <Error>{error}</Error>
          </div>
        </form>
        {imagem?.vizualizacao && (
          <div
            style={{ backgroundImage: `url("${imagem.vizualizacao}")` }}
            className="block h-120 w-130 self-center rounded-2xl bg-cover bg-center p-2"
          ></div>
        )}
      </div>
    </section>
  );
}

