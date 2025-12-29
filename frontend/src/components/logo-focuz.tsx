import { IconInnerShadowTop } from "@tabler/icons-react";
import { Link } from "react-router-dom";

export function LogoFocuz() {
  return (
    <Link to={"/"} className=" flex items-center gap-2">
      <IconInnerShadowTop className="!size-5" />
      <span className="text-base font-semibold">Focuz</span>
    </Link>
  );
}
