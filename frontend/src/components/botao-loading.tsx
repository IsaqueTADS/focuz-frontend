import { Loader2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";

export function BotaoLoading({ children }: { children?: React.ReactNode }) {
  return (
    <Button  disabled>
      <Loader2Icon className="animate-spin" />
      {children ? children : "Carregando..."}
    </Button>
  );
}
