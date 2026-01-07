import { useUsuario } from "@/contexts/usuario-context";

import { FeedEventos } from "../eventos/feed-eventos";

export function EventosUsuarios() {
  const { data } = useUsuario();

  if (!data) return null;

  return (
    <div>
      <FeedEventos usuarioId={data.id} />
    </div>
  );
}
