import { z } from 'zod'

/** Cada linha de contato do verso. O tipo escolhe o ícone. */
export const contatoDoCartaoSchema = z.object({
  tipo: z.enum(['site', 'mensagem', 'email', 'whatsapp', 'linkedin', 'local']),
  rotulo: z.string(),
  valor: z.string(),
  href: z.string().optional(),
})

/** O que vai dentro do arquivo de contato (.vcf). Só entra o que existir. */
export const vcardSchema = z.object({
  site: z.url(),
  email: z.email().optional(),
  telefone: z.string().optional(),
  linkedin: z.url().optional(),
})

/** Fonte única de verdade dos dados que CartaoDeVisita recebe. */
export const cartaoDeVisitaDataSchema = z.object({
  marca: z.object({
    src: z.string(),
    alt: z.string(),
    largura: z.number(),
    altura: z.number(),
  }),
  selo: z.string(),
  nome: z.string(),
  cargo: z.string(),
  empresa: z.string(),
  assinatura: z.string(),
  contatos: z.array(contatoDoCartaoSchema).min(1),
  /** QR code que abre este mesmo cartão no aparelho de quem aponta a câmera. */
  codigo: z.object({ src: z.string(), alt: z.string(), legenda: z.string() }),
  vcard: vcardSchema,
  /** Para onde o botão "entrar no site" leva. */
  destino: z.string(),
  rotulos: z.object({
    virar: z.string(),
    dica: z.string(),
    voltar: z.string(),
    salvar: z.string(),
    entrar: z.string(),
  }),
})
