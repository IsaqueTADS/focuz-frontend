import { api } from "@/services/api";

export async function recuperarSenha(
  email: string,
  signal?: AbortSignal
) {
  console.log(email)
  const response = await api.post(
    `/auth/recuperar-senha`,
    {email: email},
    {
      signal,
    }
  );

  return response.data;
}
