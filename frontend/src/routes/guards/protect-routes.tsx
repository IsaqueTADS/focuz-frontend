import { Navigate } from "react-router-dom";

import { useUsuario } from "@/contexts/usuario-context";
import Loading from "@/helpers/loading";

export function ProtectRoute({ children }: React.PropsWithChildren) {
  const { login } = useUsuario();

  if (login) return children;
  if (!login) return <Navigate to={"/auth/login"} />;
  else <Loading />;
}
