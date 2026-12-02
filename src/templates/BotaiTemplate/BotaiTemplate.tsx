import { Cabecalho } from '@/components/Cabecalho/Cabecalho'
import { CriadorDeAssistente } from '@/components/CriadorDeAssistente/CriadorDeAssistente'
import { ProdutoHero } from '@/components/ProdutoHero/ProdutoHero'
import { ProdutoPerguntas } from '@/components/ProdutoPerguntas/ProdutoPerguntas'
import { ProdutoPlanos } from '@/components/ProdutoPlanos/ProdutoPlanos'
import { ProdutoSecao } from '@/components/ProdutoSecao/ProdutoSecao'
import { botaiTemplateStyles as s } from './BotaiTemplate.styles'
import type { BotaiTemplateProps } from './BotaiTemplate.types'

// Recebe os dados, monta a página do BotAí e exporta para a rota. Só JSX.
export function BotaiTemplate(dados: BotaiTemplateProps) {
  return (
    <div className={s.pagina}>
      <Cabecalho {...dados.cabecalho} />
      <main>
        <ProdutoHero {...dados.hero} />
        <ProdutoSecao {...dados.passos} />
        <CriadorDeAssistente {...dados.criador} />
        <ProdutoSecao {...dados.recursos} />
        <ProdutoPlanos {...dados.planos} />
        <ProdutoPerguntas {...dados.perguntas} />
      </main>
    </div>
  )
}
