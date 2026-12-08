import { AreaDoTime } from '@/components/AreaDoTime/AreaDoTime'
import { CenaDoCartao } from '@/components/CenaDoCartao/CenaDoCartao'
import { CriadorDeAssistente } from '@/components/CriadorDeAssistente/CriadorDeAssistente'
import { JanelaDeContato } from '@/components/JanelaDeContato/JanelaDeContato'
import { botaiConteudo } from '@/content/botai'
import { janelaDeContatoConteudo } from '@/content/contatoDoBotai'
import { useAbreContato } from '@/hooks/useAbreContato'
import { useAreaDoTime } from '@/hooks/useAreaDoTime'
import type { LoginTemplateProps } from './LoginTemplate.types'

// Recebe os dados, monta a área do time e exporta para a rota. Só JSX.
// O Dave e a janela "Falar com a T.I.Sunami" são os mesmos do /botai.
export function LoginTemplate(dados: LoginTemplateProps) {
  const contato = useAbreContato()
  const tela = useAreaDoTime(dados, contato.abrir)

  return (
    <CenaDoCartao
      titulo={tela.titulo}
      marca={tela.marca}
      atalho={tela.atalho}
      acao={tela.acao}
    >
      <AreaDoTime
        {...tela.area}
        dave={<CriadorDeAssistente {...botaiConteudo.dave.criador} />}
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
