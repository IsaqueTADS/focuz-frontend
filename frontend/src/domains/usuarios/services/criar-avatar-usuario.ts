import { apiUpload } from "@/services/api";

export async function criarAvatarUsuario(
  formData: FormData,
  signal?: AbortSignal
) {
  const response = await apiUpload.post(`/usuarios/me/avatar`, formData, {
    signal,
  });

  return response.data;
}
