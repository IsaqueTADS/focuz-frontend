import { Calendar, Clock, Mail, MapPin, Phone, SquarePen, Trash, User } from "lucide-react";
import { Link, useParams } from "react-router-dom";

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useUsuario } from "@/contexts/usuario-context";
import { useEventoUnico } from "@/domains/eventos/hooks/use-evento-unico";

export function PaginaEventoUnico() {
  const { eventoId } = useParams();
  const { data } = useUsuario();
  const { evento } = useEventoUnico({ eventoId: eventoId || "" });

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatarHora = (data: string) => {
    return new Date(data).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Header com usuário e ações */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {evento?.usuario.foto_url ? (
              <img
                src={evento.usuario.foto_url}
                className="w-12 h-12 rounded-lg object-cover border-2 border-border"
                alt={evento?.usuario.nome}
              />
            ) : (
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted border-2 border-border">
                <User className="w-6 h-6 text-muted-foreground" />
              </div>
            )}
            <div>
              <p className="text-sm text-muted-foreground">Criado por</p>
              <h3 className="text-lg font-semibold">@{evento?.usuario.nome}</h3>
            </div>
          </div>

          {evento && data?.id === evento?.usuario_id && (
            <div className="flex gap-2">
              <Button asChild variant="outline" size="sm">
                <Link to={`/perfil/evento/editar/${evento?.id}`}>
                  <SquarePen className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Editar</span>
                </Link>
              </Button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm">
                    <Trash className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Deletar</span>
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-destructive">
                      Deseja realmente excluir este evento?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Ao confirmar, este evento será excluído permanentemente e
                      não poderá ser recuperado. Esta ação não pode ser desfeita.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction className="bg-destructive hover:bg-destructive/90">
                      Confirmar Exclusão
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}
        </div>

        {/* Banner do evento */}
        <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden shadow-lg">
          <img
            src={evento?.banner_evento_url}
            alt={evento?.titulo}
            className="w-full h-full object-cover"
          />
          {evento?.is_evento_pago && (
            <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              Evento Pago
            </div>
          )}
        </div>

        {/* Grid de informações */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coluna principal - Informações do evento */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card de Informações Básicas */}
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">{evento?.titulo}</CardTitle>
                <CardDescription>
                  {evento?.categoriaEvento.titulo || "Categoria não especificada"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {evento?.descricao ? (
                  <p className="text-base leading-relaxed whitespace-pre-wrap">
                    {evento.descricao}
                  </p>
                ) : (
                  <p className="text-muted-foreground italic">
                    Nenhuma descrição fornecida
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Card de Data e Horário */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Data e Horário
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground font-medium">INÍCIO</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{formatarData(evento?.data_hora_inicio || "")}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{formatarHora(evento?.data_hora_inicio || "")}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground font-medium">TÉRMINO</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{formatarData(evento?.data_hora_fim || "")}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{formatarHora(evento?.data_hora_fim || "")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Coluna lateral - Localização e Contatos */}
          <div className="space-y-6">
            {/* Card de Localização */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Localização
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground font-medium mb-1">ESTADO</p>
                  <p>{evento?.cidade.estado.nome}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-muted-foreground font-medium mb-1">CIDADE</p>
                  <p>{evento?.cidade.nome}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-muted-foreground font-medium mb-1">CATEGORIA</p>
                  <p>{evento?.categoriaEvento.titulo}</p>
                </div>
              </CardContent>
            </Card>

            {/* Card de Contatos */}
            <Card>
              <CardHeader>
                <CardTitle>Informações de Contato</CardTitle>
                <CardDescription>
                  Entre em contato com o organizador
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {evento?.telefone_contato && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="space-y-0.5">
                      <p className="text-xs text-muted-foreground font-medium">TELEFONE</p>
                      <p className="text-sm">{evento.telefone_contato}</p>
                    </div>
                  </div>
                )}

                {evento?.email_contato && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="space-y-0.5">
                      <p className="text-xs text-muted-foreground font-medium">EMAIL</p>
                      <p className="text-sm break-all">{evento.email_contato}</p>
                    </div>
                  </div>
                )}

                {evento?.instagram && (
                  <div className="flex items-start gap-3">
                    <svg className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <div className="space-y-0.5">
                      <p className="text-xs text-muted-foreground font-medium">INSTAGRAM</p>
                      <p className="text-sm">{evento.instagram}</p>
                    </div>
                  </div>
                )}

                {!evento?.telefone_contato && !evento?.email_contato && !evento?.instagram && (
                  <p className="text-sm text-muted-foreground italic text-center py-4">
                    Nenhuma informação de contato fornecida
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}