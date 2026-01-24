import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import type { ImagemState } from "@/@types/imagem";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";





export function PaginaImpulsarEvento() {
 
  const [imagem, setImagem] = React.useState<ImagemState>();
  const { impulsoEventoId } = useParams();
  const navigate = useNavigate();


  // async function handleSubmit(event: React.FormEvent) {
  //   event.preventDefault();

  //   const formData = new FormData();
  //   formData.append("banner_evento_impulso", imagem?.arquivo || "");

  //   const { url, options } = ATUALIZAR_BANNER_IMPULSO(
  //     formData,
  //     impulsoEventoId || "",
  //   );

  //   const { response } = await request(url, options);

  //   if (response?.ok) {
  //     navigate(`/perfil/eventos/me/impulsos/${usuarioContexto?.data?.id}`);
  //   }
  // }

  return (
    <section className="flex flex-col gap-10 p-2">
      <header className="flex h-4 w-full">
        <h1 className="mb-5 self-start text-xl font-bold sm:text-3xl lg:mb-0">
          Editar Impulso
        </h1>
      </header>

      <div className="flex gap-3">
        <form
          // onSubmit={handleSubmit}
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

          {/* {loading ? (
            <ButtonLoading>Enviando...</ButtonLoading>
          ) : (
            <Button type="submit" className="self-end">
              Enviar
            </Button>
          )} */}

          <div className="mb-9 h-5 max-w-[300px]">
            {/* <Error>{error}</Error> */}
            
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

