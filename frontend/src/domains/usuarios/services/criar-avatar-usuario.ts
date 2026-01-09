import { api } from "@/services/api";

export async function criarAvatarUsuario(
  formData: FormData,
  signal?: AbortSignal
) {
  const response = await api.post(`/usuarios/me/avatar`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    signal,
  });

  return response.data;
}
