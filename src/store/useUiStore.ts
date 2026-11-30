import { create } from 'zustand'

/**
 * Estado de UI compartilhado da landing (modais, menu).
 * Conteúdo não entra aqui: vem de src/content/ validado por Zod.
 */
type UiState = {
  /** Id do modal aberto, ou null quando nenhum está aberto. */
  modalAtivo: string | null
  menuAberto: boolean
}

type UiActions = {
  abrirModal: (id: string) => void
  fecharModal: () => void
  alternarMenu: () => void
}

export const useUiStore = create<UiState & UiActions>((set) => ({
  modalAtivo: null,
  menuAberto: false,
  abrirModal: (id) => set({ modalAtivo: id }),
  fecharModal: () => set({ modalAtivo: null }),
  alternarMenu: () => set((s) => ({ menuAberto: !s.menuAberto })),
}))
