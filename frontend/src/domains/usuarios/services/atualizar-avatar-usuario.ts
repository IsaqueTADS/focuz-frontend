import { apiUpload } from "@/services/api";

export async function atualizarAvatarUsuario(
  formData: FormData,
  signal?: AbortSignal
) {
  const response = await apiUpload.post(`/usuarios/me/avatar`, formData, {
    signal,
  });

  return response.data;
}
