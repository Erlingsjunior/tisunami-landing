import { useEffect, useRef } from 'react'
import { prefereMenosMovimento } from '@/utils/movimento'

/** Largura da beirada que faz a fileira andar, em px. */
const BEIRADA = 180
/** Passo máximo por quadro, em px, com o mouse bem na ponta. */
const VELOCIDADE = 9
/** Quanto o mouse anda, segurando o botão, até virar arrasto (e não clique). */
const ARRASTO_MINIMO = 6

/**
 * Fileira que rola de lado sem prender a pessoa:
 * - a rodinha comum SEMPRE rola a página, mesmo com o mouse em cima;
 * - Shift + rodinha e o gesto de lado do touchpad rolam a fileira;
 * - com o ponteiro perto de uma ponta, a fileira anda sozinha para aquele
 *   lado (mais rápido quanto mais perto da ponta);
 * - dá para arrastar com o mouse (no toque, o dedo já arrasta sozinho);
 * - as setas do teclado trocam de item (quem cuida é a lista de abas).
 * Não anda sozinha com "reduzir movimento".
 */
export function useTrilhoQueDesliza<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const trilho = ref.current
    if (!trilho) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let passo = 0
    let quadro = 0

    const andar = () => {
      const antes = trilho.scrollLeft
      trilho.scrollLeft += passo
      // Chegou ao fim (ou não há o que rolar): para de gastar quadro.
      if (passo === 0 || trilho.scrollLeft === antes) {
        quadro = 0
        return
      }
      quadro = requestAnimationFrame(andar)
    }

    const aoMover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || prefereMenosMovimento()) return
      if (arrasto?.andou) return
      if (trilho.scrollWidth <= trilho.clientWidth) return
      const caixa = trilho.getBoundingClientRect()
      const beirada = Math.min(BEIRADA, caixa.width / 4)
      const daEsquerda = e.clientX - caixa.left
      const daDireita = caixa.right - e.clientX
      if (daEsquerda < beirada)
        passo = -Math.max(1.5, VELOCIDADE * (1 - daEsquerda / beirada))
      else if (daDireita < beirada)
        passo = Math.max(1.5, VELOCIDADE * (1 - daDireita / beirada))
      else passo = 0
      if (passo !== 0 && !quadro) quadro = requestAnimationFrame(andar)
    }

    const aoSair = () => {
      passo = 0
    }

    // Só o Shift + rodinha vira rolagem de lado. A rodinha comum segue para
    // a página, e o gesto de lado do touchpad (deltaX) o navegador já rola.
    const aoRodar = (e: WheelEvent) => {
      if (!e.shiftKey || e.deltaX !== 0 || e.deltaY === 0) return
      const fim = trilho.scrollWidth - trilho.clientWidth
      const podeAndar =
        (e.deltaY < 0 && trilho.scrollLeft > 0) ||
        (e.deltaY > 0 && trilho.scrollLeft < fim - 1)
      if (!podeAndar) return
      e.preventDefault()
      trilho.scrollLeft += e.deltaY
    }

    // Arrastar com o mouse. Se virou arrasto, o clique do fim não troca de item.
    let arrasto: { x: number; inicio: number; andou: boolean } | null = null
    const aoApertar = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      if (trilho.scrollWidth <= trilho.clientWidth) return
      arrasto = { x: e.clientX, inicio: trilho.scrollLeft, andou: false }
    }
    const aoArrastar = (e: PointerEvent) => {
      if (!arrasto) return
      const dx = e.clientX - arrasto.x
      if (!arrasto.andou && Math.abs(dx) < ARRASTO_MINIMO) return
      if (!arrasto.andou) {
        arrasto.andou = true
        passo = 0
        trilho.style.cursor = 'grabbing'
      }
      trilho.scrollLeft = arrasto.inicio - dx
    }
    const aoSoltar = () => {
      if (!arrasto) return
      const andou = arrasto.andou
      arrasto = null
      trilho.style.cursor = ''
      if (!andou) return
      const engolirClique = (e: MouseEvent) => {
        e.stopPropagation()
        e.preventDefault()
      }
      trilho.addEventListener('click', engolirClique, {
        capture: true,
        once: true,
      })
      // Se o clique não vier (soltou fora), a armadilha não fica armada.
      window.setTimeout(
        () => trilho.removeEventListener('click', engolirClique, true),
        0,
      )
    }

    trilho.addEventListener('pointermove', aoMover)
    trilho.addEventListener('pointerleave', aoSair)
    trilho.addEventListener('wheel', aoRodar, { passive: false })
    trilho.addEventListener('pointerdown', aoApertar)
    window.addEventListener('pointermove', aoArrastar)
    window.addEventListener('pointerup', aoSoltar)
    // Arrastar link/imagem do navegador atrapalharia o arrasto da fileira.
    const semArrastoNativo = (e: DragEvent) => e.preventDefault()
    trilho.addEventListener('dragstart', semArrastoNativo)
    return () => {
      trilho.removeEventListener('pointerdown', aoApertar)
      window.removeEventListener('pointermove', aoArrastar)
      window.removeEventListener('pointerup', aoSoltar)
      trilho.removeEventListener('dragstart', semArrastoNativo)
      cancelAnimationFrame(quadro)
      trilho.removeEventListener('pointermove', aoMover)
      trilho.removeEventListener('pointerleave', aoSair)
      trilho.removeEventListener('wheel', aoRodar)
    }
  }, [])

  return ref
}
