import { z } from 'zod'

/** Fonte única de verdade dos dados que Projetos recebe. */
export const projetosDataSchema = z.object({
  id: z.string(),
  selo: z.string(),
  titulo: z.string(),
  descricao: z.string(),
  /** Os painéis da tela dividida (3 a 5 produtos). */
  itens: z
    .array(
      z.object({
        id: z.string(),
        /** Mundo visual do painel: a água da T.I.Sunami, arte de fundo ou a cor da marca do produto. */
        tema: z.enum(['onda', 'arte', 'laranja', 'borai', 'qiao']),
        tipo: z.string(),
        nome: z.string(),
        /** Logo do produto no lugar do nome escrito (o nome vira o texto alternativo). */
        logo: z.string().optional(),
        /** Símbolo que fica ao lado do nome escrito (QIAO: a ponte que forma o Q). */
        simbolo: z.string().optional(),
        /** Até 2 avisos de reserva que flutuam sobre a foto (ex.: "Yoga na praia · amanhã 7h · reservado"). */
        reservas: z.array(z.string()).max(2).optional(),
        frase: z.string(),
        /** Frase com uma palavra que troca (Boraí: "Já decidiu o que vai [viver] hoje?"). Substitui a frase. */
        fraseQueGira: z
          .object({
            antes: z.string(),
            palavras: z.array(z.string()).min(2),
            depois: z.string(),
          })
          .optional(),
        /** Palco igual ao topo do site do produto: foto, um celular, avisos e um pedido. */
        palco: z
          .object({
            foto: z.object({ src: z.string(), alt: z.string() }),
            tela: z.string(),
            avisos: z
              .array(
                z.object({
                  titulo: z.string(),
                  sub: z.string(),
                  tipo: z.enum(['certo', 'sol', 'mare']).default('mare'),
                }),
              )
              .max(3),
            pedido: z
              .object({ quem: z.string(), texto: z.string() })
              .optional(),
          })
          .optional(),
        descricao: z.string(),
        /** O que o produto faz, um por linha: palavra forte e explicação curta. */
        pontos: z
          .array(z.object({ nome: z.string(), texto: z.string() }))
          .max(4)
          .optional(),
        etiquetas: z.array(z.string()).default([]),
        /** externo: abre o site do produto em outra aba. Interno: página dentro da T.I.Sunami. */
        link: z.object({
          rotulo: z.string(),
          href: z.string(),
          externo: z.boolean().default(true),
        }),
        /** Cenário desenhado no alto do painel, que continua na cor de baixo (QIAO: a ponte). */
        cenaNoAlto: z.string().optional(),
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
    .max(5),
})
