import { api } from "@/services/api";

export async function recuperarSenha(
  email: string,
  signal?: AbortSignal
) {
  const response = await api.post(
    `/auth/recuperar-senha`,
    {  email},
    {
      signal,
    }
  );

  return response.data;
}
