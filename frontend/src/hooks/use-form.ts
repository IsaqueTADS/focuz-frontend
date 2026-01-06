// useForm.ts
import React from "react";
import { z } from "zod";

type TipoValidacao =
  | "cep"
  | "email"
  | "senha"
  | "telefone"
  | "instagram"
  | "obrigatorio"
  | false;

interface UseFormRetorno {
  value: string;
  error: string | null;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => boolean;
  validate: () => boolean;
  setValue: (valor: string) => void;
}

const schemas: Record<string, z.ZodString> = {
  cep: z.string().regex(/^\d{5}-?\d{3}$/, "CEP inválido"),

  email: z.string().email("Email inválido"),

  senha: z
    .string()
    .regex(
      /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/,
      "A senha deve conter entre 6 e 16 caracteres, incluir pelo menos um número e pelo menos um dos seguintes caracteres especiais: ! @ # $ % ^ & *."
    ),

  telefone: z
    .string()
    .regex(
      /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/,
      "O telefone deve conter o DDD (2 dígitos) seguido do número, podendo ter 8 ou 9 dígitos, ex: (11) 91234-5678 ou 11912345678."
    ),

  instagram: z
    .string()
    .regex(
      /^@(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/,
      "O usuário do Instagram deve ter 1 a 30 caracteres, podendo conter letras, números, underscores e pontos, sem pontos no início/fim ou consecutivos, e tem que ter um @ no inicio."
    ),

  obrigatorio: z.string().min(1, "Preencha um valor"),
};

const useForm = (tipoValidacao: TipoValidacao): UseFormRetorno => {
  const [value, setValue] = React.useState<string>("");
  const [error, setError] = React.useState<string | null>(null);

  function validar(valorParaValidar: string): boolean {
    // Validação desabilitada
    if (tipoValidacao === false) {
      setError(null);
      return true;
    }

    // Validação com Zod
    const schema = schemas[tipoValidacao];

    if (!schema) {
      setError(null);
      return true;
    }

    const resultado = schema.safeParse(valorParaValidar);

    if (!resultado.success) {
      setError(resultado.error.issues[0].message);
      return false;
    }

    setError(null);
    return true;
  }

  function onChange(event: React.ChangeEvent<HTMLInputElement>): void {
    const novoValor = event.target.value;
    if (error) validar(novoValor);
    setValue(novoValor);
  }

  return {
    value,
    error,
    onChange,
    onBlur: () => validar(value),
    validate: () => validar(value),
    setValue,
  };
};

export default useForm;
