import { z } from 'zod'

/** Fonte única de verdade dos dados que Projetos recebe. */
export const projetosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** As duas metades da tela dividida. */
  itens: z
    .array(
      z.object({
        id: z.string(),
        /** Mundo visual da metade: arte de fundo ou a cor da marca do produto. */
        tema: z.enum(['arte', 'laranja']),
        tipo: z.string(),
        nome: z.string(),
        frase: z.string(),
        descricao: z.string(),
        etiquetas: z.array(z.string()).default([]),
        link: z.object({ rotulo: z.string(), href: z.string() }),
        /** Leque de celulares no canto da metade: telas do app e, no do meio, o vídeo. */
        leque: z
          .object({
            telas: z.array(z.string()).length(4),
            video: z.object({ src: z.string(), capa: z.string() }),
          })
          .optional(),
        imagem: z.object({ src: z.string(), alt: z.string() }).optional(),
      }),
    )
    .length(2),
  /** Produto citado em uma linha, abaixo da divisão. */
  extra: z.object({ nome: z.string(), texto: z.string() }).optional(),
})
