import React from "react";
import { useNavigate } from "react-router-dom";

import { BotaoLoading } from "@/components/botao-loading";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRecuperarSenha } from "@/domains/auth/hook/use-recuperar-senha";
import useForm from "@/hooks/use-form";

export function PaginaRecuperarSenha () {
  const emailForm = useForm('email')
  const {recuperarSenhaFetch, loading, error} = useRecuperarSenha()

  const navigate = useNavigate()

  async function handleRecuperarSenha() {

    if(!emailForm.validate()) return ;



   const response =  await recuperarSenhaFetch(emailForm.value)
    // if(!response?.error)navigate('/auth/recuperar/otp')


  }

  return <div>
    <FieldGroup className="flex items-center justify-center h-screen">
      <Field className="w-auto border p-6 gap-8 rounded-2xl">
        <FieldContent>
          <FieldLabel>Digite um email para recuperação</FieldLabel>
        <Input type="email" value={emailForm.value} onChange={emailForm.onChange} onBlur={emailForm.onBlur}  />
        <FieldDescription>Enviaremo sum codigo para seu email para recuperar sua conta</FieldDescription>
        </FieldContent>
       <FieldContent>
        <Button variant={'outline'}>Cancelar</Button>


        {loading ? <BotaoLoading>Enviando...</BotaoLoading>  :    <Button onClick={handleRecuperarSenha}>Enviar</Button>}
       
       </FieldContent>
      </Field>
    </FieldGroup>
  </div>

}