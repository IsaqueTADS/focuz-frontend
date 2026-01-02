import { Link } from "react-router-dom"; 

import { Button } from "@/components/ui/button"; 

const PaginaNotFound = () => {
  return (
    <section className="bg-mued flex min-h-screen flex-col items-center justify-center p-4">
      <div className="space-y-6 text-center">
        <h1 className="text-primary text-8xl font-bold">404</h1>
        <h2 className="text-foreground text-2xl font-semibold">
          Página não encontrada
        </h2>
        <p className="text-muted-foreground mx-auto max-w-md">
          A página que você está procurando não existe ou foi removida.
        </p>

        <Button asChild variant="default" size="lg">
          <Link to="/">Voltar para a INÍCIO</Link>
        </Button>
      </div>
    </section>
  );
};

export default PaginaNotFound;
