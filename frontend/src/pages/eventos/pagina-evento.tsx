import { Sparkles, SquarePen, Trash, User } from "lucide-react";
import React from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUsuario } from "@/contexts/usuario-context";
import { useEventoUnico } from "@/domains/eventos/hooks/useEventoUnico";

export function PaginaEvento() {
  const { eventoId } = useParams();

  const { data } = useUsuario();

  const { evento } = useEventoUnico({ eventoId: eventoId || "" });

  const navigate = useNavigate();

  // async function handleDelete() {

  //   const { response } = await request(url, options);

  //   if (response?.ok) {
  //     navigate(`/perfil/eventos/me/${usuarioContexto?.data?.id}`);
  //   }
  // }

  if (!evento) return null;

  return (
    <section className="flex flex-col gap-0 p-2">
      <header className="flex justify-between w-full max-w-5xl mx-auto space-y-6">
        <Tabs defaultValue="meuperfil" className="md:mb-6 mb-4">
          <TabsList>
            <TabsTrigger value="meuperfil" asChild>
              <NavLink to={`/eventos/${eventoId}`}>Inforamação Evento</NavLink>
            </TabsTrigger>
            <TabsTrigger value="meuseventos">
              <NavLink to={`/eventos/${eventoId}/mapa`}>Mapa Endereço</NavLink>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {data?.id === evento?.usuario_id && (
          <Link to={`/perfil/evento/impulsionar/${evento?.id}`}>
            <Button className="">
              <Sparkles />
              Impulsonar Evento
            </Button>
          </Link>
        )}
      </header>

      <div className="w-full max-w-5xl px-4 py-6 mx-auto space-y-6">
        {/* Header com usuário e botão editar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {evento?.usuario.foto_url ? (
              <img
                src={evento.usuario.foto_url}
                className="object-cover w-10 h-10 rounded-md"
                alt={evento?.usuario.nome}
              />
            ) : (
              <div className="bg-muted flex items-center justify-center w-10 h-10 p-2 rounded-md">
                <User className="text-muted-foreground w-5 h-5" />
              </div>
            )}
            <h3 className="md:text-lg text-base font-semibold">
              @{evento?.usuario.nome}
            </h3>
          </div>

          {evento && data?.id === evento?.usuario_id && (
            <Link
              to={`/perfil/evento/editar/${evento?.id}`}
              className="text-primary hover:underline flex items-center gap-1 text-sm"
            >
              <SquarePen className="w-5 h-5" />
              <span className="sm:block hidden">Editar</span>
            </Link>
          )}
        </div>

        {/* Banner do evento */}
        <div
          className="h-72 rounded-xl md:h-100 w-full bg-center bg-cover shadow"
          style={{
            backgroundImage: `url("${evento?.banner_evento_url}")`,
          }}
        />

        {/* Título e informações principais */}
        <div className="space-y-3">
          <div className="flex justify-between break-words">
            <h2 className="w-[600px] text-2xl font-bold break-words">
              {evento?.titulo}
            </h2>

            {data?.id === evento?.usuario_id && (
              <AlertDialog>
                <AlertDialogTrigger className="flex gap-2 text-red-500">
                  <Trash /> <span>Deletar</span>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Deseja realmente excluir este evento??
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Ao confirmar, este evento será excluído permanentemente e
                      não poderá ser recuperado.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    {/* <AlertDialogAction onClick={handleDelete}>
                      Continue
                    </AlertDialogAction> */}
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
          <p className="break-all">{evento?.descricao}</p>
          <Separator />
          <div className="space-y-1 text-sm">
            <p>
              <strong>Início:</strong>{" "}
              {evento?.data_hora_inicio
                ? new Date(evento.data_hora_inicio).toLocaleString("pt-BR", {
                    dateStyle: "short",
                    timeStyle: "short",
                  })
                : "Não informado"}
            </p>
            <p>
              <strong>Fim:</strong>{" "}
              {evento?.data_hora_fim
                ? new Date(evento.data_hora_fim).toLocaleString("pt-BR", {
                    dateStyle: "short",
                    timeStyle: "short",
                  })
                : "Não informado"}
            </p>
          </div>
        </div>

        {/* Localização e categoria */}
        <div className="space-y-2 text-sm">
          <Separator />
          <p>
            <strong>Estado:</strong> {evento?.cidade.estado.nome}
          </p>
          <p>
            <strong>Cidade:</strong> {evento?.cidade.nome}
          </p>
          <p>
            <strong>Categoria:</strong> {evento?.categoriaEvento.titulo}
          </p>
        </div>

        {/* Contatos */}
        <div className="space-y-2 text-sm">
          <Separator />
          <p>
            <strong>Telefone contato:</strong>{" "}
            {evento?.telefone_contato || "Não informado"}
          </p>
          <p>
            <strong>Instagram:</strong> {evento?.instagram || "Não informado"}
          </p>
          <p>
            <strong>Email contato:</strong>{" "}
            {evento?.email_contato || "Não informado"}
          </p>
        </div>
      </div>
    </section>
  );
}
