import type Lenis from 'lenis'

let lenis: Lenis | null = null

/** O scroll suave se registra aqui para o resto do site poder comandá-lo. */
export function registrarRolagem(instancia: Lenis | null) {
  lenis = instancia
}

/**
 * Rola até um elemento no ritmo dos links internos do site; com `naHora`,
 * pula direto. Sem scroll suave (reduzir movimento), sempre pula direto.
 */
export function rolarPara(alvo: HTMLElement, { naHora = false } = {}) {
  if (!lenis) {
    alvo.scrollIntoView()
    return
  }
  lenis.scrollTo(alvo, { immediate: naHora, force: true })
}

// Velocidade constante: a cena começa a andar no mesmo instante do clique.
const constante = (t: number) => t

/**
 * Rola até um elemento levando `duracao` segundos. É o que deixa uma cena
 * guiada por scroll tocar sozinha, do começo ao fim. Sem scroll suave
 * (reduzir movimento), pula direto para o destino.
 */
export function rolarAte(alvo: HTMLElement, duracao: number) {
  if (!lenis) {
    alvo.scrollIntoView()
    return
  }
  lenis.scrollTo(alvo, { duration: duracao, easing: constante, force: true })
}
