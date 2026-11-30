import { cva } from 'class-variance-authority'

export const numerosDeckStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 pt-24 pb-28 sm:px-10 sm:pt-32 sm:pb-36 lg:py-24',
  luz: 'luz-submersa pointer-events-none absolute inset-0',
  miolo:
    'relative mx-auto flex w-full max-w-[90rem] flex-col gap-12 lg:grid lg:min-h-[calc(100dvh-12rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:content-center lg:items-center lg:gap-x-16 lg:gap-y-6',
  // No desktop a seção cabe inteira em uma tela: texto à esquerda, baralho à direita.
  cabecalho: 'flex max-w-3xl flex-col gap-4 lg:row-span-2',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] lg:text-[clamp(2rem,min(4.2vw,8dvh),4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'max-w-xl text-base leading-relaxed text-neblina sm:text-lg',
  // Palco com perspectiva: é ele que dá profundidade à inclinação dos cartões.
  palco:
    'relative mx-auto w-full max-w-[47.5rem] cursor-grab touch-pan-y pb-16 [perspective:1400px] lg:col-start-2 lg:max-w-[min(47.5rem,calc((100dvh-21rem)*1.6))] lg:pb-10 active:cursor-grabbing',
  pilha: 'grid aspect-[4/5] w-full list-none p-0 sm:aspect-[16/10]',
  cartao:
    'col-start-1 row-start-1 size-full [transform-style:preserve-3d] will-change-transform',
  inclina: 'size-full [transform-style:preserve-3d]',
  controles:
    'mx-auto flex w-full max-w-[47.5rem] items-center gap-4 lg:col-start-2 lg:max-w-[min(47.5rem,calc((100dvh-21rem)*1.6))]',
  indicadores: 'flex flex-1 items-center gap-2',
  indicador:
    'group relative h-11 flex-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda',
  trilho:
    'absolute inset-x-0 top-1/2 block h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-espuma/15 transition-colors group-hover:bg-espuma/30',
  preenchimento: 'block size-full origin-left scale-x-0 bg-onda',
  botoes: 'flex items-center gap-2',
  botao: cva(
    'inline-flex size-11 items-center justify-center rounded-full border border-espuma/20 text-espuma transition-colors hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda',
    {
      variants: { ativo: { true: 'border-onda text-onda', false: '' } },
      defaultVariants: { ativo: false },
    },
  ),
  icone: 'size-4',
  anuncio: 'sr-only',
}
