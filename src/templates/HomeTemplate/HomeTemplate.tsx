import { Cabecalho } from '@/components/Cabecalho/Cabecalho'
import { Contato } from '@/components/Contato/Contato'
import { Faixa } from '@/components/Faixa/Faixa'
import { Hero } from '@/components/Hero/Hero'
import { IaFirst } from '@/components/IaFirst/IaFirst'
import { Janela } from '@/components/Janela/Janela'
import { NumerosDeck } from '@/components/NumerosDeck/NumerosDeck'
import { Projetos } from '@/components/Projetos/Projetos'
import { Rodape } from '@/components/Rodape/Rodape'
import { Servicos } from '@/components/Servicos/Servicos'
import { useHome } from '@/hooks/useHome'
import { homeTemplateStyles as s } from './HomeTemplate.styles'
import type { HomeTemplateProps } from './HomeTemplate.types'

// Recebe os dados, monta a página e exporta para a rota. Só JSX.
export function HomeTemplate(dados: HomeTemplateProps) {
  const tela = useHome(dados)

  return (
    <div className={s.pagina}>
      <Cabecalho {...tela.cabecalho} aoAbrirSelo={tela.abrirJanelaIaFirst} />
      <main className={s.conteudo}>
        <div className={s.codigo} aria-hidden="true">
          <span className={s.lampejo({ vez: 'a' })} />
          <span className={s.lampejo({ vez: 'b' })} />
          <span className={s.lampejo({ vez: 'c' })} />
        </div>
        <Hero {...tela.hero} />
        <NumerosDeck {...tela.numeros} />
        <Servicos {...tela.servicos} />
        <Projetos {...tela.projetos} />
        <IaFirst {...tela.iaFirst} />
        <Faixa {...tela.faixa} />
        <Contato {...tela.contato} />
      </main>
      <Rodape {...tela.rodape} />
      <Janela
        {...tela.janelaIaFirst}
        aberta={tela.janelaIaFirstAberta}
        aoFechar={tela.fecharJanela}
      />
    </div>
  )
}
