import { useUiStore } from '@/store/useUiStore'
import type { HomeTemplateProps } from '@/templates/HomeTemplate/HomeTemplate.types'

const JANELA_IA_FIRST = 'ia-first'

/** Toda a lógica da tela Home mora aqui, não no TSX. */
export function useHome(dados: HomeTemplateProps) {
  const modalAtivo = useUiStore((estado) => estado.modalAtivo)
  const abrirModal = useUiStore((estado) => estado.abrirModal)
  const fecharModal = useUiStore((estado) => estado.fecharModal)

  return {
    ...dados,
    janelaIaFirstAberta: modalAtivo === JANELA_IA_FIRST,
    abrirJanelaIaFirst: () => abrirModal(JANELA_IA_FIRST),
    fecharJanela: fecharModal,
  }
}
