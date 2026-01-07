import clsx from "clsx";
import { SquarePen, User } from "lucide-react";
import { Link } from "react-router-dom";

import type { Evento } from "@/@types/eventos";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { useUsuario } from "@/contexts/usuario-context";

type TamanhoCardEvento = "sm" | "md" | "lg";

interface EventoCardProps {
  evento: Evento;
  size?: TamanhoCardEvento;
}

const sizeStyles = {
  sm: {
    card: "w-[280px] h-[320px]",
    banner: "h-[120px]",
    title: "text-base",
    description: "text-sm",
    month: "text-lg",
    day: "text-2xl",
  },
  md: {
    card: "w-[360px] h-[420px]",
    banner: "h-[210px]",
    title: "text-lg",
    description: "text-sm",
    month: "text-xl",
    day: "text-3xl",
  },
  lg: {
    card: "w-[420px] h-[520px]",
    banner: "h-[270px]",
    title: "text-xl",
    description: "text-base",
    month: "text-2xl",
    day: "text-4xl",
  },
};


export function EventoCard({ evento, size = "md" }: EventoCardProps) {
  const styles = sizeStyles[size];

  const dataHoje = new Date(evento.data_hora_inicio);
  const mes = new Intl.DateTimeFormat("pt-BR", { month: "short" })
    .format(dataHoje)
    .replace(".", "")
    .toUpperCase();
  const dia = dataHoje.getDate();

  const { data } = useUsuario();

  return (
    <Card
      className={clsx(
        "overflow-hidden rounded-2xl p-0  pb-4 gap-0",
        styles.card
      )}
    >
      <Link to={`/eventos/${evento.id}`} className="p-0">
        <CardHeader className="p-0">
          <div
            className={clsx("bg-cover bg-center", styles.banner)}
            style={{
              backgroundImage: `url("${evento.banner_evento_url}")`,
            }}
          />
        </CardHeader>
      </Link>

      <CardDescription>
        <div className="flex items-center justify-between px-3 mt-0">
          <div className="flex items-center gap-2">
            {evento.usuario.foto_url ? (
              <img
                src={evento.usuario.foto_url}
                className="h-7 w-7 object-cover rounded-md"
              />
            ) : (
              <div className="bg-muted-foreground rounded-md p-0.5">
                <User />
              </div>
            )}
            <h3 className="md:text-base text-sm font-bold">
              @{evento.usuario.nome}
            </h3>
          </div>

          {data && data?.id === evento.usuario_id && (
            <Link
              to={`/perfil/evento/editar/${evento.id}`}
              className="flex gap-2"
            >
              <SquarePen />

              <p>Editar</p>
            </Link>
          )}
        </div>
      </CardDescription>

      <CardContent className="flex gap-4 px-4 pb-5 mt-4">
        <div className="flex flex-col items-center">
          <span className={clsx("text-primary font-bold", styles.month)}>
            {mes}
          </span>
          <span className={clsx("font-bold", styles.day)}>{dia}</span>
        </div>

        <div className="flex-1 min-w-[0]">
          <h2
            className={clsx("line-clamp-2 font-bold break-words", styles.title)}
          >
            {evento.titulo}
          </h2>

          <p
            className={clsx(
              "mt-1 line-clamp-3 font-light break-words text-muted-foreground",
              styles.description
            )}
          >
            {evento.descricao}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
