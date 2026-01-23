import React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import useForm from "@/hooks/use-form";

export function RecuperarSenha () {
  const emailForm = useForm('email')

  async function handleRecuperarSenha() {

    if(!emailForm.validate()) return ;


    

    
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
        <Button>Enviar</Button>
       </FieldContent>
      </Field>
    </FieldGroup>
  </div>

}