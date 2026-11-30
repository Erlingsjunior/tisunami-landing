import { encode } from 'uqr'

/**
 * Desenha um QR code: devolve o lado, em módulos, e o caminho SVG dos módulos
 * escuros. A borda de dois módulos soma com a moldura clara do cartão para
 * formar a margem de silêncio que as câmeras pedem.
 */
export function desenharQr(conteudo: string) {
  const { size, data } = encode(conteudo, { ecc: 'M', border: 2 })
  let caminho = ''
  for (let linha = 0; linha < size; linha++) {
    for (let coluna = 0; coluna < size; coluna++) {
      if (data[linha]?.[coluna]) caminho += `M${coluna} ${linha}h1v1h-1z`
    }
  }
  return { lado: size, caminho }
}
