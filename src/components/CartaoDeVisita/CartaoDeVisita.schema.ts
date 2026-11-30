import { z } from 'zod'

/** Cada linha de contato do verso. O tipo escolhe o ícone. */
export const contatoDoCartaoSchema = z.object({
  tipo: z.enum([
    'site',
    'telefone',
    'mensagem',
    'email',
    'whatsapp',
    'linkedin',
    'local',
  ]),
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

const imagemSchema = z.object({
  src: z.string(),
  alt: z.string(),
  largura: z.number(),
  altura: z.number(),
})

/** Fonte única de verdade dos dados que CartaoDeVisita recebe. */
export const cartaoDeVisitaDataSchema = z.object({
  /** A marca inteira, na frente. */
  marca: imagemSchema,
  /** Só o símbolo, no alto do verso quando o cartão está em pé. */
  simbolo: imagemSchema,
  selo: z.string(),
  nome: z.string(),
  cargo: z.string(),
  empresa: z.string(),
  assinatura: z.string(),
  contatos: z.array(contatoDoCartaoSchema).min(1),
  /** QR code do cartão: `conteudo` é o endereço que ele abre no aparelho de quem aponta a câmera. */
  codigo: z.object({
    conteudo: z.string(),
    alt: z.string(),
    legenda: z.string(),
  }),
  vcard: vcardSchema,
  /** Para onde o botão "entrar no site" leva. */
  destino: z.string(),
  rotulos: z.object({
    virar: z.string(),
    /** Convite para virar, para quem toca na tela. */
    dica: z.string(),
    /** O mesmo convite, para quem usa mouse. */
    dicaMouse: z.string(),
    voltar: z.string(),
    salvar: z.string(),
    /** O mesmo botão, para quem usa mouse: no computador ele baixa um arquivo. */
    salvarMouse: z.string(),
    /** Nome curto de "salvar", para o botão redondo do cartão em pé. */
    salvarCurto: z.string(),
    entrar: z.string(),
  }),
})
