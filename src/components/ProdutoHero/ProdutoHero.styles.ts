import { cva } from 'class-variance-authority'

export const produtoHeroStyles = {
  raiz: 'relative flex min-h-[92dvh] items-end overflow-hidden bg-abismo px-5 pt-36 pb-20 sm:px-10 sm:pb-28',
  fundo: 'fundo-mar pointer-events-none absolute inset-0 opacity-80',
  // A corrente passa por baixo do título, como no contato da home.
  corrente:
    'pointer-events-none absolute inset-x-0 bottom-0 h-[34vh] opacity-70',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-full', {
    variants: {
      camada: {
        frente: 'top-[22%] opacity-50 [--passo:720px] [--tempo:11s]',
        meio: 'top-0 opacity-25 [--passo:1080px] [--tempo:19s]',
        fundo: '-top-[22%] opacity-15 [--passo:1500px] [--tempo:31s]',
      },
    },
  }),
  miolo: 'relative mx-auto flex w-full max-w-[90rem] flex-col gap-8',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2.6rem,9vw,8rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-espuma [font-stretch:112%] text-balance',
  linha: cva('block', {
    variants: { destaque: { true: 'text-onda', false: '' } },
    defaultVariants: { destaque: false },
  }),
  apoio: 'max-w-2xl text-lg leading-relaxed text-neblina sm:text-xl',
  acoes: 'flex flex-wrap gap-4',
  acao: cva(
    'inline-flex min-h-14 items-center justify-center rounded-full px-9 text-lg font-semibold transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.98] max-sm:w-full',
    {
      variants: {
        primaria: {
          true: 'bg-onda text-abismo focus-visible:outline-espuma',
          false:
            'border border-espuma/30 text-espuma hover:border-onda focus-visible:outline-onda',
        },
      },
    },
  ),
  assinatura:
    'self-start rounded-full border border-espuma/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-neblina transition-colors hover:border-onda hover:text-onda',
}
