import {
  type MouseEvent,
  type SyntheticEvent,
  useEffect,
  useRef,
  useState,
} from 'react'

/** Espera o teclado do celular terminar de subir antes de ajustar a rolagem. */
const TEMPO_DO_TECLADO = 320

/**
 * A janela "Falar com uma pessoa" (um <dialog> modal):
 * - abre e fecha pelo estado `aberta` (a transição é do CSS);
 * - Esc e clique fora pedem para fechar (aoFechar);
 * - enquanto aberta, a página atrás não rola;
 * - no celular, a folha fica acima do teclado e o campo em que a pessoa
 *   está digitando rola para o meio da janela.
 * O formulário só monta na primeira vez que a janela abre. Se a mensagem
 * saiu, ao abrir de novo ele recomeça limpo (quem só fechou guarda o rascunho).
 */
export function useJanelaDeContato(aberta: boolean, aoFechar: () => void) {
  const ref = useRef<HTMLDialogElement>(null)
  const [montado, setMontado] = useState(false)
  const [rodada, setRodada] = useState(0)
  const enviou = useRef(false)

  useEffect(() => {
    const janela = ref.current
    if (!janela) return
    if (aberta && !janela.open) {
      setMontado(true)
      janela.showModal()
    } else if (!aberta && janela.open) {
      janela.close()
    }
    if (aberta && enviou.current) {
      enviou.current = false
      setRodada((r) => r + 1)
    }
  }, [aberta])

  // Trava a rolagem da página atrás e acompanha o teclado do celular.
  useEffect(() => {
    const janela = ref.current
    if (!aberta || !janela) return
    const raiz = document.documentElement
    const antes = raiz.style.overflow
    raiz.style.overflow = 'hidden'

    const visivel = window.visualViewport
    const medir = () => {
      if (!visivel) return
      const teclado = Math.max(
        0,
        window.innerHeight - visivel.height - visivel.offsetTop,
      )
      janela.style.setProperty('--teclado', `${teclado}px`)
      janela.style.setProperty('--altura-visivel', `${visivel.height}px`)
    }
    medir()
    visivel?.addEventListener('resize', medir)
    visivel?.addEventListener('scroll', medir)

    let espera = 0
    const aoFocar = (evento: FocusEvent) => {
      const campo = evento.target as HTMLElement
      if (!campo.matches('input, textarea')) return
      window.clearTimeout(espera)
      espera = window.setTimeout(
        () => campo.scrollIntoView({ block: 'center', behavior: 'smooth' }),
        TEMPO_DO_TECLADO,
      )
    }
    janela.addEventListener('focusin', aoFocar)

    return () => {
      raiz.style.overflow = antes
      visivel?.removeEventListener('resize', medir)
      visivel?.removeEventListener('scroll', medir)
      janela.removeEventListener('focusin', aoFocar)
      window.clearTimeout(espera)
    }
  }, [aberta])

  // Esc: quem fecha é o estado (assim a saída também anima).
  const aoCancelar = (evento: SyntheticEvent<HTMLDialogElement>) => {
    evento.preventDefault()
    aoFechar()
  }

  // Fechou por outro caminho (o navegador): o estado acompanha.
  const aoFecharSozinha = () => {
    if (aberta) aoFechar()
  }

  // Clique no fundo escuro (fora do miolo) fecha.
  const aoClicarFora = (evento: MouseEvent<HTMLDialogElement>) => {
    if (evento.target === evento.currentTarget) aoFechar()
  }

  const aoEnviado = () => {
    enviou.current = true
  }

  return {
    ref,
    montado,
    rodada,
    aoEnviado,
    aoCancelar,
    aoFecharSozinha,
    aoClicarFora,
  }
}
