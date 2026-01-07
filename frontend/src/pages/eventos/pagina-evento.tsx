import { Sparkles } from "lucide-react";
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useParams,
} from "react-router-dom";

import { Button } from "@/components/ui/button";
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
              <NavLink to={`/eventos/${eventoId}`}>Informação Evento</NavLink>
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

      <div>
        <Outlet />
      </div>
    </section>
  );
}
