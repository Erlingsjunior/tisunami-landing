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

/**
 * Passo com que cada cena começa: a primeira troca (pergunta do cliente e a
 * resposta do bot) já aparece, para a telinha nunca começar vazia.
 */
export function passoInicial(cena: CenaDeNegocio) {
  return cena.conversa[1]?.de === 'bot' ? 1 : 0
}

/**
 * Fases do fluxo de uma cena, na ordem em que o visitante vê:
 * -1 a cena acabou de entrar; 0 o cliente conversa (seta 1 acesa);
 * 1 o pedido confirmou e a gota corre para a Suíte; 2 a Suíte registrou e a
 * gota corre para a equipe; 3 a equipe recebeu.
 */
export type FaseDoFluxo = -1 | 0 | 1 | 2 | 3

/** Quem está em destaque: o cartão que cresce enquanto os outros recuam. */
export type FocoDoFluxo = 'cliente' | 'suite' | 'equipe'

/**
 * O quadro da cena seguindo o fluxo: a conversa anda pelo passo, mas o que
 * nasce da confirmação (item novo na Suíte, aviso da equipe) só aparece quando
 * a gota chega lá.
 */
export function quadroDoFluxo(
  cena: CenaDeNegocio,
  passo: number,
  digitando: boolean,
  fase: FaseDoFluxo,
) {
  const gatilho = cena.aviso.noPasso
  const conversa = quadroDaCena(cena, passo, digitando)
  const suite = quadroDaCena(
    cena,
    fase >= 2 ? passo : Math.min(passo, gatilho - 1),
    false,
  )
  const foco: FocoDoFluxo =
    fase >= 3 ? 'equipe' : fase >= 1 ? 'suite' : 'cliente'
  return {
    falas: conversa.falas,
    itens: emOrdemDeHorario(suite.itens),
    avisoVisivel: fase >= 3 && conversa.avisoVisivel,
    foco,
  }
}

/** Minutos do dia de "16:00" ou "4:00 PM" (sem hora: vai para o fim). */
export function minutosDoDia(hora?: string) {
  const m = hora?.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i)
  if (!m) return Number.POSITIVE_INFINITY
  const turno = m[3]?.toUpperCase()
  const h = turno
    ? (Number(m[1]) % 12) + (turno === 'PM' ? 12 : 0)
    : Number(m[1])
  return h * 60 + Number(m[2])
}

/** A lista da Suíte arrumada por horário: o item novo entra no lugar certo. */
function emOrdemDeHorario<T extends { hora?: string }>(itens: T[]) {
  return itens
    .map((item, i) => ({ item, i }))
    .sort(
      (a, b) =>
        minutosDoDia(a.item.hora) - minutosDoDia(b.item.hora) || a.i - b.i,
    )
    .map((x) => x.item)
}

/** Quanto da cena já passou (0 a 1): enche a água do pontinho do carrossel. */
export function progressoDaCena(
  cena: CenaDeNegocio,
  passo: number,
  fase: FaseDoFluxo,
) {
  const inicio = passoInicial(cena)
  const total = cena.conversa.length - inicio
  const feito = Math.max(0, passo - inicio) + (fase >= 3 ? 1 : 0)
  return Math.min(1, 0.2 + (0.8 * feito) / Math.max(1, total))
}
