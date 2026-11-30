/** Só os dígitos, com o 55 do Brasil na frente quando a pessoa não digitou. */
export function normalizarTelefone(texto: string) {
  const digitos = texto.replace(/\D/g, '')
  return digitos.length <= 11 ? `55${digitos}` : digitos
}

/** "5511995682825" vira "+55 11 99568-2825". Fora desse padrão, só ganha o +. */
export function formatarTelefone(digitos: string) {
  const partes = digitos.match(/^55(\d{2})(\d{4,5})(\d{4})$/)
  return partes ? `+55 ${partes[1]} ${partes[2]}-${partes[3]}` : `+${digitos}`
}
