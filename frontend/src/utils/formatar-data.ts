export function formartarData(data: string) {
  const dataBruta = new Date(data);
  return dataBruta.toLocaleDateString("pt-BR");
}
