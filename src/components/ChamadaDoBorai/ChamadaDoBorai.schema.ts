import { z } from 'zod'

/** Um celular do leque: a tela real do concierge do Boraí numa reserva. */
const telaDoBoraiSchema = z.object({
  id: z.string(),
  /** Nome curto do negócio, para o botão que traz este celular à frente. */
  negocio: z.string(),
  /** Captura da tela do app (em /public/borai), no idioma da página. */
  imagem: z.string(),
  /** A cena inteira em uma frase, para leitor de tela. */
  descricao: z.string(),
  /** O que cai na Suíte do dono quando esta reserva fecha. */
  suite: z.object({ ferramenta: z.string(), texto: z.string() }),
})

/** Fonte única de verdade dos dados que ChamadaDoBorai recebe. */
export const chamadaDoBoraiDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** O caminho da reserva, do Boraí até a Suíte (3 passos curtos). */
  passos: z
    .array(z.object({ titulo: z.string(), texto: z.string() }))
    .length(3),
  botao: z.object({ rotulo: z.string(), href: z.string() }),
  /** Linha pequena embaixo do botão (ex.: "em lançamento"). */
  nota: z.string(),
  /** Rótulos do leque: o grupo de botões e o "ver a reserva de ...". */
  leque: z.object({ rotulo: z.string(), ver: z.string() }),
  /** O leque de celulares com telas reais do Boraí, um negócio em cada. */
  telas: z.array(telaDoBoraiSchema).min(4).max(5),
})
