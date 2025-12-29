import type { Estado } from "./estados";

export interface Cidade {
  id: string;
  nome: string;
  estado: Estado;
}
