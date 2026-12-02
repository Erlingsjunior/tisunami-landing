import { z } from 'zod'

/** Fonte única de verdade dos dados que Projetos recebe. */
export const projetosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Os três painéis da tela dividida. */
  itens: z
    .array(
      z.object({
        id: z.string(),
        /** Mundo visual do painel: a água da T.I.Sunami, arte de fundo ou a cor da marca do produto. */
        tema: z.enum(['onda', 'arte', 'laranja']),
        tipo: z.string(),
        nome: z.string(),
        frase: z.string(),
        descricao: z.string(),
        etiquetas: z.array(z.string()).default([]),
        /** externo: abre o site do produto em outra aba. Interno: página dentro da T.I.Sunami. */
        link: z.object({
          rotulo: z.string(),
          href: z.string(),
          externo: z.boolean().default(true),
        }),
        /** Arte que cobre o painel inteiro. */
        imagem: z.object({ src: z.string(), alt: z.string() }).optional(),
        /** Conversa de exemplo, em balões, no alto do painel. */
        conversa: z
          .array(
            z.object({
              de: z.enum(['cliente', 'assistente']),
              texto: z.string(),
            }),
          )
          .max(4)
          .optional(),
        /** Leque de celulares no alto do painel: telas do app e, no do meio, o vídeo. */
        leque: z
          .object({
            telas: z.array(z.string()).length(4),
            video: z.object({ src: z.string(), capa: z.string() }),
          })
          .optional(),
      }),
    )
    .length(3),
})
