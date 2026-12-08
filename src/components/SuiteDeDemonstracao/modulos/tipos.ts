import type { Atendente } from '@/hooks/useAtendenteDaSuite'
import type { Suite } from '@/hooks/useSuiteDeDemonstracao'
import type { ModuloDaSuite, TextosDaSuite } from '../SuiteDeDemonstracao.types'

/** O que todo módulo recebe: a suíte, os textos e o atendente (para pedir algo a ele). */
export type ModuloProps = {
  suite: Suite
  t: TextosDaSuite
  atendente: Atendente
  irPara: (modulo: ModuloDaSuite) => void
}
