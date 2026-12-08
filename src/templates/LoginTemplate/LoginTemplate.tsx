import { AreaDoTime } from '@/components/AreaDoTime/AreaDoTime'
import { CartaoDeVisita } from '@/components/CartaoDeVisita/CartaoDeVisita'
import { CenaDoCartao } from '@/components/CenaDoCartao/CenaDoCartao'
import { CriadorDeAssistente } from '@/components/CriadorDeAssistente/CriadorDeAssistente'
import { JanelaDeContato } from '@/components/JanelaDeContato/JanelaDeContato'
import { SuiteDeDemonstracao } from '@/components/SuiteDeDemonstracao/SuiteDeDemonstracao'
import { botaiConteudo } from '@/content/botai'
import { janelaDeContatoConteudo } from '@/content/contatoDoBotai'
import { suiteConteudo } from '@/content/suite'
import { useAbreContato } from '@/hooks/useAbreContato'
import { useAreaDoTime } from '@/hooks/useAreaDoTime'
import type { LoginTemplateProps } from './LoginTemplate.types'

// Recebe os dados, monta a área do time e exporta para a rota. Só JSX.
// O Dave e a janela "Falar com a T.I.Sunami" são os mesmos do /botai; a suíte
// é a de uso livre, com o atendente do negócio ao lado.
export function LoginTemplate(dados: LoginTemplateProps) {
  const contato = useAbreContato()
  const tela = useAreaDoTime(dados, contato.abrir)

  return (
    <CenaDoCartao
      titulo={tela.titulo}
      marca={tela.marca}
      atalho={tela.atalho}
      acao={tela.acao}
      cheia={tela.cheia}
    >
      <AreaDoTime
        {...tela.area}
        dave={<CriadorDeAssistente {...botaiConteudo.dave.criador} doTime />}
        suite={<SuiteDeDemonstracao {...suiteConteudo} />}
        cartaoDeVisita={
          tela.cartaoDeVisita ? (
            <CartaoDeVisita {...tela.cartaoDeVisita} />
          ) : null
        }
      />
      <JanelaDeContato
        {...janelaDeContatoConteudo}
        aberta={contato.aberta}
        aoFechar={contato.fechar}
        origem={dados.origemDoContato}
      />
    </CenaDoCartao>
  )
}
