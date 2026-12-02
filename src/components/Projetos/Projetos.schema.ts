import { z } from 'zod'

/** Fonte única de verdade dos dados que Projetos recebe. */
export const projetosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Textos de apoio da roda (acessibilidade e dica de uso). */
  rotulos: z.object({
    roda: z.string(),
    dica: z.string(),
    dicaToque: z.string(),
  }),
  /** As três fatias da roda de produtos. */
  itens: z
    .array(
      z.object({
        id: z.string(),
        /** Mundo visual da fatia: arte de fundo, a cor da marca do produto ou a água da T.I.Sunami. */
        tema: z.enum(['arte', 'laranja', 'onda']),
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
        imagem: z.object({ src: z.string(), alt: z.string() }).optional(),
      }),
    )
    .length(3),
})
