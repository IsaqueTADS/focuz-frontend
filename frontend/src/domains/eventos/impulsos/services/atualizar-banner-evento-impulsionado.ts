
import { api } from "@/services/api";

export async function atualizarBannerEventoImpulsionado(
  formData: FormData,
  signal?: AbortSignal
) {
  const response = await api.patch(
    `/impulsos/atualizar/banner/`,
    formData
    ,
    {
      signal,
    }
  );

  return response.data;
}
