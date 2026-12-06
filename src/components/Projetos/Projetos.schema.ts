import { z } from 'zod'

/** Fonte única de verdade dos dados que Projetos recebe. */
export const projetosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Os painéis da tela dividida (3 ou 4 produtos). */
  itens: z
    .array(
      z.object({
        id: z.string(),
        /** Mundo visual do painel: a água da T.I.Sunami, arte de fundo ou a cor da marca do produto. */
        tema: z.enum(['onda', 'arte', 'laranja', 'borai']),
        tipo: z.string(),
        nome: z.string(),
        /** Logo do produto no lugar do nome escrito (o nome vira o texto alternativo). */
        logo: z.string().optional(),
        /** Até 2 avisos de reserva que flutuam sobre a foto (ex.: "Yoga na praia · amanhã 7h · reservado"). */
        reservas: z.array(z.string()).max(2).optional(),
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
        /** Leque de celulares no alto do painel: 4 telas e o vídeo no do meio, ou 5 telas. */
        leque: z
          .object({
            telas: z.array(z.string()).min(4).max(5),
            video: z.object({ src: z.string(), capa: z.string() }).optional(),
          })
          .optional(),
      }),
    )
    .min(3)
    .max(4),
})
