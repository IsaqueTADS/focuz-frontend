
import { api } from "@/services/api";

export async function atualizarBannerEventoImpulsionado(
  formData: FormData,
  impulsoEventoId : string,
  signal?: AbortSignal
) {
  const response = await api.patch(
    `/impulsos/atualizar/banner/${impulsoEventoId}`,
    formData
    ,
    {
      signal,
    }
  );

  return response.data;
}
