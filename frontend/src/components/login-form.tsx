import React from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useUsuario } from "@/contexts/usuario-context";
import Error from "@/helpers/error";
import { cn } from "@/lib/utils";

import { BotaoLoading } from "./botao-loading";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [email, setEmail] = React.useState("");
  const [senha, setSenha] = React.useState("");

  const { usuarioLogin, error, data, loading } = useUsuario();

  console.log(data);

  function handleClick() {
    if (email.length > 0 && senha.length > 0) {
      usuarioLogin({ email, senha });
    }
  }

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Faça login na sua conta</h1>
          <p className="text-muted-foreground text-balance text-sm">
            Digite seu e-mail abaixo para entrar na sua conta
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">E-mail</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="seu@exemplo.com"
            value={email}
            onChange={({ currentTarget }) => setEmail(currentTarget.value)}
            required
          />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Senha</FieldLabel>
          </div>
          <Input
            id="password"
            type="password"
            value={senha}
            onChange={({ currentTarget }) => setSenha(currentTarget.value)}
            required
          />
        </Field>
        <Field>
          {loading ? (
            <BotaoLoading />
          ) : (
            <Button type="submit" onClick={handleClick}>
              Entrar
            </Button>
          )}
        </Field>
        <FieldDescription>
          <Error> {error} </Error>
        </FieldDescription>
        <Field>
          <FieldDescription className="text-center">
            Não tem uma conta?{" "}
            <Link className="underline-offset-4 underline" to={"/auth/signup"}>
              Cadastre-se
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
