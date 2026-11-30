import { z } from 'zod'

/**
 * Contrato da mensagem de contato. É a única fonte de verdade: o formulário
 * valida com ele antes de enviar e o servidor valida de novo ao receber.
 */
export const contatoMensagemSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, 'Diga como podemos te chamar.')
    .max(120, 'Nome muito longo.'),
  email: z
    .email('Confira o e-mail: é por ele que vamos responder.')
    .max(200, 'E-mail muito longo.'),
  empresa: z
    .string()
    .trim()
    .max(160, 'Nome de empresa muito longo.')
    .default(''),
  /** Uma ou várias frentes: a pessoa marca quantas quiser, ou nenhuma. */
  interesse: z.array(z.string().trim().max(80)).max(12).default([]),
  mensagem: z
    .string()
    .trim()
    .min(10, 'Conte um pouco mais: uma ou duas frases já ajudam.')
    .max(4000, 'Mensagem muito longa: resuma em até 4.000 caracteres.'),
  /** Armadilha para robôs: fica escondido, gente não preenche. */
  site: z.string().max(200).default(''),
})

export type ContatoMensagem = z.infer<typeof contatoMensagemSchema>
export type ContatoCampo = keyof ContatoMensagem
