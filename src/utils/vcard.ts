export type ContatoParaVcard = {
  nome: string
  cargo: string
  empresa: string
  site: string
  email?: string
  telefone?: string
  linkedin?: string
}

// No vCard, vírgula, ponto e vírgula e barra invertida separam campos.
const escapar = (texto: string) => texto.replace(/([\\,;])/g, '\\$1')

/**
 * Monta o texto de um arquivo de contato (vCard 3.0), o formato que a agenda
 * de qualquer celular abre. Campos que não existem ficam de fora.
 */
export function montarVcard(contato: ContatoParaVcard) {
  const partes = contato.nome.trim().split(/\s+/)
  const sobrenome = partes.length > 1 ? (partes.at(-1) ?? '') : ''
  const prenome =
    partes.length > 1 ? partes.slice(0, -1).join(' ') : contato.nome

  const linhas = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapar(sobrenome)};${escapar(prenome)};;;`,
    `FN:${escapar(contato.nome)}`,
    `ORG:${escapar(contato.empresa)}`,
    `TITLE:${escapar(contato.cargo)}`,
    `URL:${contato.site}`,
    contato.email && `EMAIL;TYPE=INTERNET:${contato.email}`,
    contato.telefone && `TEL;TYPE=CELL:${contato.telefone}`,
    contato.linkedin && `URL;TYPE=LinkedIn:${contato.linkedin}`,
    'END:VCARD',
  ]
  return linhas.filter(Boolean).join('\r\n')
}

/** "Erling Sriubas" vira "erling-sriubas": nome de arquivo sem acento nem espaço. */
export function nomeDeArquivo(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
