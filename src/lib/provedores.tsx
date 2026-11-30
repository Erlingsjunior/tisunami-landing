import type { ReactNode } from 'react'
import { useRecadoDoConsole } from '@/hooks/useRecadoDoConsole'
import { useRolagemSuave } from '@/hooks/useRolagemSuave'

/** Comportamentos globais do site. Entra uma vez, na raiz. */
export function Provedores({ children }: { children: ReactNode }) {
  useRolagemSuave()
  useRecadoDoConsole()
  return children
}
