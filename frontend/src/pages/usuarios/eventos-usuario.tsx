import { useParams } from "react-router-dom";

import { FeedEventos } from "../eventos/feed-eventos";

export function EventosUsuarios() {
  const { usuarioId } = useParams();

  return (
    <div>
      <FeedEventos usuarioId={usuarioId} />
    </div>
  );
}
