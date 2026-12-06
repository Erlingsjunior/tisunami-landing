import type { CenaDeNegocio } from '@/components/VitrineDeNegocios/VitrineDeNegocios.types'

/** Pedaço de uma fala: texto comum ou botão de resposta rápida ([[assim]]). */
export type Trecho = { texto: string; opcao: boolean }

/** "Tenho [[9:00]] ou [[10:30]]" → texto, botão, texto, botão. */
export function trechosDaFala(texto: string): Trecho[] {
  const trechos: Trecho[] = []
  for (const [i, parte] of texto.split(/\[\[(.+?)\]\]/).entries()) {
    if (parte) trechos.push({ texto: parte, opcao: i % 2 === 1 })
  }
  return trechos
}

/** Situação de um item da Suíte quando a conversa está neste passo. */
export function estadoNoPasso(
  estados: CenaDeNegocio['suite']['itens'][number]['estados'],
  passo: number,
) {
  return estados.filter((e) => e.noPasso <= passo).at(-1)?.rotulo
}

/**
 * O que está à vista na cena neste passo da conversa (-1 = antes de começar).
 * `digitando` = o bot está "escrevendo" a próxima fala.
 */
export function quadroDaCena(
  cena: CenaDeNegocio,
  passo: number,
  digitando: boolean,
) {
  return {
    falas: cena.conversa.map((f, i) => ({
      ...f,
      frase: trechosDaFala(f.texto)
        .filter((t) => !t.opcao)
        .map((t) => t.texto)
        .join('')
        .trim(),
      opcoes: trechosDaFala(f.texto)
        .filter((t) => t.opcao)
        .map((t) => t.texto),
      visivel: i <= passo,
      digitando: digitando && i === passo + 1,
    })),
    itens: cena.suite.itens.map((item) => {
      const apareceu = item.noPasso === undefined || item.noPasso <= passo
      return {
        ...item,
        visivel: apareceu,
        novo: item.noPasso !== undefined && apareceu,
        estado: estadoNoPasso(item.estados, passo),
      }
    }),
    avisoVisivel: cena.aviso.noPasso <= passo,
  }
}

/** Próximo índice, dando a volta no fim e no começo. */
export function girar(indice: number, total: number, direcao: 1 | -1) {
  return (indice + direcao + total) % total
}
