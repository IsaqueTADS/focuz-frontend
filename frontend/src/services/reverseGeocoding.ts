// services/reverseGeocoding.ts
import axios from "axios";

export type EnderecoTexto = {
  rua?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  numero?: string;
  enderecoCompleto?: string;
};

export async function buscarEnderecoPorCoordenadas(
  latitude: number,
  longitude: number
): Promise<EnderecoTexto> {
  const resposta = await axios.get(
    "https://nominatim.openstreetmap.org/reverse",
    {
      params: {
        lat: latitude,
        lon: longitude,
        format: "json",
        addressdetails: 1,
      },
    }
  );

  const endereco = resposta.data.address;

  return {
    rua: endereco.road,
    bairro: endereco.suburb,
    cidade: endereco.city || endereco.town,
    estado: endereco.state,
    cep: endereco.postcode,
    numero: endereco.house_number,
    enderecoCompleto: resposta.data.display_name,
  };
}
