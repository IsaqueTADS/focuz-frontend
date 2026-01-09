import clsx from "clsx";
import { Shield, User } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

import { Card } from "@/components/ui/card";

export function ConfigUsuario() {
  return (
    <div className="max-w-7xl grid items-start grid-cols-4 gap-5 m-auto">
      <Card className="gap-1 p-2">
        <NavLink
          to={"/perfil/config"}
          end
          className={({ isActive }) =>
            clsx(
              "flex gap-1.5 p-2  rounded-md text-md items-center justify-start",
              isActive && "bg-accent "
            )
          }
        >
          <User className="h-5.5" /> Perfil
        </NavLink>
        <NavLink
          to={"/perfil/config/conta"}
          className={({ isActive }) =>
            clsx(
              "flex gap-1.5 p-2  rounded-md text-md items-center justify-start",
              isActive && "bg-accent "
            )
          }
        >
          <Shield className="h-5.5" /> Conta
        </NavLink>
      </Card>

      <div className=" flex items-start justify-start col-span-3 p-0">
        <Outlet />
      </div>
    </div>
  );
}
