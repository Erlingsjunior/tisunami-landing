import { useEffect, useRef } from 'react'

/**
 * Liga o estado "aberta" ao <dialog> nativo: abre como modal, fecha, e fecha
 * também quando a pessoa clica no fundo escuro em volta da janela.
 */
export function useJanela(aberta: boolean, aoFechar: () => void) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const janela = ref.current
    if (!janela) return
    if (aberta && !janela.open) janela.showModal()
    if (!aberta && janela.open) janela.close()
  }, [aberta])

  useEffect(() => {
    const janela = ref.current
    if (!janela) return
    // O miolo cobre a janela inteira: se o alvo do clique é o próprio <dialog>, foi no fundo.
    const aoClicar = (evento: MouseEvent) => {
      if (evento.target === janela) aoFechar()
    }
    janela.addEventListener('click', aoClicar)
    return () => janela.removeEventListener('click', aoClicar)
  }, [aoFechar])

  return { ref }
}
