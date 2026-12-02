import { cva } from 'class-variance-authority'

export const projetosStyles = {
  raiz: 'relative overflow-hidden bg-abismo pt-24 pb-24 sm:pt-36 sm:pb-36',
  luz: 'luz-submersa pointer-events-none absolute inset-0',
  cabecalho:
    'relative mx-auto flex w-full max-w-[90rem] flex-col gap-4 px-5 pb-10 sm:px-10 sm:pb-14',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'max-w-xl text-base leading-relaxed text-neblina sm:text-lg',
  // Roda à esquerda, painel do produto à direita (empilhados no celular).
  palco:
    'relative mx-auto grid w-full max-w-[90rem] items-center gap-10 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16',
  roda: 'relative mx-auto w-full max-w-[min(40rem,92vw)]',
  svg: 'block size-full overflow-visible select-none',
  // Anéis de água: giram devagar, em sentidos opostos (classes em styles.css).
  anelFrente: 'roda-gira fill-none stroke-onda/60 [stroke-width:1.6]',
  anelFundo: 'roda-gira-reversa fill-none stroke-espuma/25 [stroke-width:1]',
  fatia:
    'cursor-pointer outline-none [&:focus-visible_[data-fatia-corpo]]:[filter:drop-shadow(0_0_14px_rgb(47_240_222/0.9))]',
  fundoFatia: cva('', {
    variants: {
      tema: {
        arte: 'fill-profundo',
        laranja: 'fill-[#f4501c]',
        onda: 'fill-corrente',
      },
    },
  }),
  imagemFatia: cva('', {
    variants: {
      tema: {
        arte: 'opacity-90',
        laranja: 'opacity-[0.16] mix-blend-multiply',
        onda: 'opacity-60',
      },
    },
  }),
  contornoFatia: cva('fill-none transition-[stroke] duration-500', {
    variants: {
      ativa: {
        true: 'stroke-espuma/70 [stroke-width:2]',
        false: 'stroke-espuma/15 [stroke-width:1]',
      },
    },
  }),
  tipoFatia: cva(
    'pointer-events-none font-sans text-[13px] font-medium uppercase tracking-[0.24em]',
    {
      variants: {
        tema: {
          arte: 'fill-onda',
          laranja: 'fill-abismo/80',
          onda: 'fill-abismo/75',
        },
      },
    },
  ),
  nomeFatia: cva(
    'pointer-events-none font-display text-[38px] font-black uppercase tracking-[-0.02em] [font-stretch:118%]',
    {
      variants: {
        tema: {
          arte: 'fill-espuma',
          laranja: 'fill-white',
          onda: 'fill-abismo',
        },
      },
    },
  ),
  // Balões de conversa que flutuam na fatia do BotAí.
  balao: cva('', {
    variants: {
      lado: {
        dono: 'fill-espuma/90',
        bot: 'fill-abismo/80',
      },
    },
  }),
  pontoBalao: cva('', {
    variants: {
      lado: {
        dono: 'fill-corrente',
        bot: 'fill-onda',
      },
    },
  }),
  divisa:
    'fio-dagua pointer-events-none fill-none stroke-onda [stroke-width:2.2]',
  ondaCircular:
    'pointer-events-none fill-none stroke-onda opacity-0 [stroke-width:1.5]',
  miolo: 'fill-abismo stroke-onda/40 [stroke-width:1.5]',
  mioloSigla:
    'pointer-events-none fill-onda font-display text-[20px] font-extrabold [font-stretch:110%]',
  mioloNome:
    'pointer-events-none fill-espuma font-display text-[20px] font-extrabold [font-stretch:110%]',
  dica: 'pt-4 text-center text-xs font-medium uppercase tracking-[0.22em] text-neblina/70',
  dicaMouse: 'hidden [@media(hover:hover)]:inline',
  dicaToque: 'inline [@media(hover:hover)]:hidden',
  // Painel do produto em destaque: a cor acompanha a fatia.
  painel: cva(
    'relative overflow-hidden rounded-[2rem] border p-7 transition-colors duration-700 sm:p-12',
    {
      variants: {
        tema: {
          arte: 'border-espuma/15 bg-profundo/80',
          laranja: 'border-[#f4501c]/50 bg-[#f4501c]/12',
          onda: 'border-onda/40 bg-corrente/15',
        },
      },
    },
  ),
  painelConteudo: 'relative flex flex-col gap-5',
  tipo: 'text-[0.6875rem] font-medium uppercase tracking-[0.26em] text-onda sm:text-xs',
  nome: 'font-display text-[clamp(2.25rem,4.6vw,4.25rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] text-espuma [font-stretch:112%] break-words',
  frase: 'font-display text-xl font-bold leading-tight text-espuma sm:text-2xl',
  projetoDescricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  etiquetas: 'flex list-none flex-wrap gap-2 p-0',
  etiqueta:
    'rounded-full border border-espuma/25 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-espuma/90',
  link: 'mt-2 inline-flex min-h-12 items-center gap-3 self-start rounded-full bg-onda px-7 text-base font-semibold text-abismo transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma active:scale-[0.98]',
  seta: 'size-4',
}

/** Balões de conversa desenhados na fatia do BotAí (ângulo relativo ao meio da fatia). */
export const BALOES = [
  { id: 'b1', lado: 'dono', desvio: -30, distancia: 0.86, largura: 58 },
  { id: 'b2', lado: 'bot', desvio: 28, distancia: 0.84, largura: 70 },
] as const
