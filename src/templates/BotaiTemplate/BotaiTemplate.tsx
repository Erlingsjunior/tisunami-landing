import { AbasDeAgua } from '@/components/AbasDeAgua/AbasDeAgua'
import { Cabecalho } from '@/components/Cabecalho/Cabecalho'
import { ChamadaDoBorai } from '@/components/ChamadaDoBorai/ChamadaDoBorai'
import { ChamadaFinal } from '@/components/ChamadaFinal/ChamadaFinal'
import { ChatAoVivo } from '@/components/ChatAoVivo/ChatAoVivo'
import { ConversaDeExemplo } from '@/components/ConversaDeExemplo/ConversaDeExemplo'
import { CriadorDeAssistente } from '@/components/CriadorDeAssistente/CriadorDeAssistente'
import { Faixa } from '@/components/Faixa/Faixa'
import { FluxoAoVivo } from '@/components/FluxoAoVivo/FluxoAoVivo'
import { FundoVivo } from '@/components/FundoVivo/FundoVivo'
import { JanelaDeContato } from '@/components/JanelaDeContato/JanelaDeContato'
import { ParceiroAcronsoft } from '@/components/ParceiroAcronsoft/ParceiroAcronsoft'
import { ProdutoAbertura } from '@/components/ProdutoAbertura/ProdutoAbertura'
import { ProdutoPerguntas } from '@/components/ProdutoPerguntas/ProdutoPerguntas'
import { ProdutoPlanos } from '@/components/ProdutoPlanos/ProdutoPlanos'
import { ProdutoSecao } from '@/components/ProdutoSecao/ProdutoSecao'
import { SetoresDoEspecialista } from '@/components/SetoresDoEspecialista/SetoresDoEspecialista'
import { VitrineDeNegocios } from '@/components/VitrineDeNegocios/VitrineDeNegocios'
import { ORIGEM_DO_CONTATO } from '@/content/contatoDoBotai'
import { useAbasDoProduto } from '@/hooks/useAbasDoProduto'
import { useAbreContato } from '@/hooks/useAbreContato'
import { useChatAoVivo } from '@/hooks/useChatAoVivo'
import { useRolouDoTopo } from '@/hooks/useRolouDoTopo'
import { useVidaDaPagina } from '@/hooks/useVidaDaPagina'
import { botaiTemplateStyles as s } from './BotaiTemplate.styles'
import type { BotaiTemplateProps } from './BotaiTemplate.types'

// Recebe os dados, monta a página do BotAí (duas abas) e exporta para a rota.
// As duas abas seguem o mesmo padrão, na mesma ordem: abertura, veja
// funcionando, letreiro, como funciona, para quem / o que faz, experimente
// (com o painel de confiança), oferta, dúvidas e a chamada final.
export function BotaiTemplate(dados: BotaiTemplateProps) {
  const [abaDave, abaEspecialista] = dados.abas.abas
  const abas = useAbasDoProduto(dados.abas.abas)
  const chat = useChatAoVivo(
    dados.especialista.teste.chat.bot,
    dados.especialista.teste.chat.tema,
  )
  const vidaRef = useVidaDaPagina(abas.ativa)
  const rolou = useRolouDoTopo()
  const contato = useAbreContato()

  return (
    <div ref={vidaRef} className={s.pagina}>
      <FundoVivo />
      <Cabecalho
        {...dados.cabecalho}
        acao={
          abas.ativa === 'especialista'
            ? dados.especialista.topo
            : dados.cabecalho.acao
        }
        pessoa={
          abas.ativa === 'especialista'
            ? dados.especialista.pessoa
            : dados.dave.pessoa
        }
      />
      <main className={s.miolo}>
        <div className={s.abas}>
          <div className={s.abasMiolo}>
            <AbasDeAgua
              {...dados.abas}
              ativa={abas.ativa}
              aoEscolher={abas.escolher}
              aoTeclar={abas.teclar}
              compacta={rolou}
            />
          </div>
        </div>
        <div
          id={`painel-${abaDave.id}`}
          role="tabpanel"
          aria-labelledby={`aba-${abaDave.id}`}
          data-aba={abaDave.id}
          hidden={abas.ativa !== abaDave.id}
          className={s.painel}
        >
          <ProdutoAbertura {...dados.dave.hero} />
          <VitrineDeNegocios {...dados.dave.vitrine} />
          <ChamadaDoBorai {...dados.dave.borai} />
          <div className={s.faixa}>
            <Faixa {...dados.dave.faixa} />
          </div>
          <ProdutoSecao {...dados.dave.passos} />
          <ProdutoSecao {...dados.dave.recursos} />
          <ProdutoSecao {...dados.dave.suite} />
          <CriadorDeAssistente {...dados.dave.criador} />
          <ProdutoPlanos {...dados.dave.planos} />
          <ProdutoPerguntas {...dados.dave.perguntas} />
          <ChamadaFinal {...dados.dave.chamada} />
        </div>
        <div
          id={`painel-${abaEspecialista.id}`}
          role="tabpanel"
          aria-labelledby={`aba-${abaEspecialista.id}`}
          data-aba={abaEspecialista.id}
          hidden={abas.ativa !== abaEspecialista.id}
          className={s.painel}
        >
          <ProdutoAbertura {...dados.especialista.abertura} />
          <ConversaDeExemplo {...dados.especialista.conversa} />
          <div className={s.faixa}>
            <Faixa {...dados.especialista.faixa} />
          </div>
          <ProdutoSecao {...dados.especialista.comoFunciona}>
            {dados.especialista.comoFunciona.fluxo ? (
              <FluxoAoVivo {...dados.especialista.comoFunciona.fluxo} />
            ) : null}
          </ProdutoSecao>
          <SetoresDoEspecialista {...dados.especialista.setores} />
          <ProdutoSecao {...dados.especialista.beneficios} />
          <ChatAoVivo
            {...dados.especialista.teste}
            endereco={chat.endereco}
            situacao={chat.situacao}
          />
          <ParceiroAcronsoft {...dados.especialista.acronsoft} />
          <ProdutoPerguntas {...dados.especialista.perguntas} />
          <ChamadaFinal {...dados.especialista.chamada} />
        </div>
      </main>
      <JanelaDeContato
        {...dados.contato}
        aberta={contato.aberta}
        aoFechar={contato.fechar}
        origem={
          abas.ativa === abaEspecialista.id
            ? ORIGEM_DO_CONTATO.especialista
            : ORIGEM_DO_CONTATO.dave
        }
      />
    </div>
  )
}
