import { z } from 'zod'

/**
 * Contrato da mensagem de contato. As mensagens de erro são códigos: o texto
 * de cada um vem do conteúdo, no idioma da página.
 * É a única fonte de verdade: o formulário
 * valida com ele antes de enviar e o servidor valida de novo ao receber.
 */
export const contatoMensagemSchema = z.object({
  nome: z.string().trim().min(2, 'nomeCurto').max(120, 'nomeLongo'),
  email: z.email('emailInvalido').max(200, 'emailLongo'),
  empresa: z.string().trim().max(160, 'empresaLonga').default(''),
  /** Uma ou várias frentes: a pessoa marca quantas quiser, ou nenhuma. */
  interesse: z.array(z.string().trim().max(80)).max(12).default([]),
  mensagem: z
    .string()
    .trim()
    .min(10, 'mensagemCurta')
    .max(4000, 'mensagemLonga'),
  /** De onde veio a mensagem (ex.: "BotAí", "Especialista M365"). Vazio = site. */
  origem: z.string().trim().max(60).default(''),
  /** Armadilha para robôs: fica escondido, gente não preenche. */
  site: z.string().max(200).default(''),
})

export type ContatoMensagem = z.infer<typeof contatoMensagemSchema>
export type ContatoCampo = keyof ContatoMensagem
