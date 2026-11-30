import { CenaDoCartao } from '@/components/CenaDoCartao/CenaDoCartao'
import { Painel } from '@/components/Painel/Painel'
import { usePainel } from '@/hooks/usePainel'
import type { PainelTemplateProps } from './PainelTemplate.types'

// Recebe os dados, monta a página e exporta para a rota. Só JSX.
export function PainelTemplate(dados: PainelTemplateProps) {
  const tela = usePainel(dados)

  return (
    <CenaDoCartao
      titulo={tela.titulo}
      marca={tela.marca}
      atalho={tela.atalho}
      acao={tela.acao}
    >
      <Painel {...tela.painel} />
    </CenaDoCartao>
  )
}
