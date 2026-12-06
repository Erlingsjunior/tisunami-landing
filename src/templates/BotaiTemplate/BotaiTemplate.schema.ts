import { z } from 'zod'
import { abasDeAguaDataSchema } from '@/components/AbasDeAgua/AbasDeAgua.schema'
import { cabecalhoDataSchema } from '@/components/Cabecalho/Cabecalho.schema'
import { chamadaDoBoraiDataSchema } from '@/components/ChamadaDoBorai/ChamadaDoBorai.schema'
import { chamadaFinalDataSchema } from '@/components/ChamadaFinal/ChamadaFinal.schema'
import { chatAoVivoDataSchema } from '@/components/ChatAoVivo/ChatAoVivo.schema'
import { conversaDeExemploDataSchema } from '@/components/ConversaDeExemplo/ConversaDeExemplo.schema'
import { criadorDeAssistenteDataSchema } from '@/components/CriadorDeAssistente/CriadorDeAssistente.schema'
import { faixaDataSchema } from '@/components/Faixa/Faixa.schema'
import { atalhoDePessoaSchema } from '@/components/FalarComPessoa/FalarComPessoa.schema'
import { fluxoAoVivoDataSchema } from '@/components/FluxoAoVivo/FluxoAoVivo.schema'
import { janelaDeContatoDataSchema } from '@/components/JanelaDeContato/JanelaDeContato.schema'
import { parceiroAcronsoftDataSchema } from '@/components/ParceiroAcronsoft/ParceiroAcronsoft.schema'
import { produtoAberturaDataSchema } from '@/components/ProdutoAbertura/ProdutoAbertura.schema'
import { produtoPerguntasDataSchema } from '@/components/ProdutoPerguntas/ProdutoPerguntas.schema'
import { produtoPlanosDataSchema } from '@/components/ProdutoPlanos/ProdutoPlanos.schema'
import { produtoSecaoDataSchema } from '@/components/ProdutoSecao/ProdutoSecao.schema'
import { setoresDoEspecialistaDataSchema } from '@/components/SetoresDoEspecialista/SetoresDoEspecialista.schema'
import { vitrineDeNegociosDataSchema } from '@/components/VitrineDeNegocios/VitrineDeNegocios.schema'

/**
 * Aba do Especialista em Microsoft 365. As duas abas seguem o mesmo padrão de
 * seções (a ordem fica no BotaiTemplate).
 */
export const especialistaDataSchema = z.object({
  abertura: produtoAberturaDataSchema,
  setores: setoresDoEspecialistaDataSchema,
  comoFunciona: produtoSecaoDataSchema.extend({
    /** As telinhas vivas que mostram o caminho de uma dúvida. */
    fluxo: fluxoAoVivoDataSchema.optional(),
  }),
  conversa: conversaDeExemploDataSchema,
  beneficios: produtoSecaoDataSchema,
  acronsoft: parceiroAcronsoftDataSchema,
  perguntas: produtoPerguntasDataSchema,
  teste: chatAoVivoDataSchema,
  /** O fecho da aba: a chamada final, igual à do Dave. */
  chamada: chamadaFinalDataSchema,
  /** Letreiro que corre entre as seções. */
  faixa: faixaDataSchema,
  /** Botão principal do cabeçalho nesta aba: testar a Maia (leva à conversa). */
  topo: z.object({ rotulo: z.string(), href: z.string() }),
  /** Atalho do cabeçalho nesta aba: falar com uma pessoa da Acronsoft. */
  pessoa: atalhoDePessoaSchema,
})

/**
 * Contrato dos dados que a página do BotAí recebe da rota.
 * Duas abas: a do Dave (criar o assistente) e a do Especialista em Microsoft 365
 * (versão de teste); a primeira de `abas` é a que abre por padrão.
 */
export const botaiTemplateDataSchema = z.object({
  cabecalho: cabecalhoDataSchema,
  abas: abasDeAguaDataSchema,
  /** Janela "Falar com uma pessoa" (abre sem sair da página). */
  contato: janelaDeContatoDataSchema,
  dave: z.object({
    /** Atalho do cabeçalho nesta aba: falar com uma pessoa da T.I.Sunami. */
    pessoa: atalhoDePessoaSchema,
    hero: produtoAberturaDataSchema,
    vitrine: vitrineDeNegociosDataSchema,
    borai: chamadaDoBoraiDataSchema,
    /** Letreiro que corre entre as seções. */
    faixa: faixaDataSchema,
    passos: produtoSecaoDataSchema,
    criador: criadorDeAssistenteDataSchema,
    recursos: produtoSecaoDataSchema,
    suite: produtoSecaoDataSchema,
    planos: produtoPlanosDataSchema,
    perguntas: produtoPerguntasDataSchema,
    /** O fecho da aba: a chamada final, igual à do Especialista. */
    chamada: chamadaFinalDataSchema,
  }),
  especialista: especialistaDataSchema,
})
