import { cva } from 'class-variance-authority'

export const abasDeAguaStyles = {
  // A ampola: vidro fumê, borda de luz fina em cima e sombra funda embaixo.
  // group/abas: as peças de dentro sabem se a água viva (WebGL) já ligou.
  raiz: 'group/abas pointer-events-auto relative isolate flex w-full gap-1 rounded-full border border-espuma/[0.14] bg-[linear-gradient(180deg,rgb(11_40_58/0.85),rgb(2_8_18/0.88))] p-1.5 shadow-[inset_0_1px_0_rgb(234_246_247/0.22),inset_0_-1px_0_rgb(2_8_18/0.6),0_24px_60px_-18px_rgb(2_8_18/0.9),0_0_0_1px_rgb(2_8_18/0.35)] backdrop-blur-2xl backdrop-saturate-150 sm:w-auto',
  // Brilho do vidro: uma faixa clara no alto da ampola, como luz batendo.
  brilho:
    'pointer-events-none absolute inset-x-5 top-px h-1/2 rounded-t-full bg-[linear-gradient(180deg,rgb(234_246_247/0.05),transparent)]',
  // A água viva (WebGL) cobre a ampola; fica atrás das abas.
  agua: 'pointer-events-none absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-700 group-data-[agua=viva]/abas:opacity-100',
  // Água simples (CSS) enquanto o WebGL não chega ou se ele não existir.
  reserva:
    'pointer-events-none absolute inset-y-1.5 left-0 -z-10 w-[var(--largura,0px)] translate-x-[var(--x,0px)] rounded-full bg-[linear-gradient(180deg,rgb(47_240_222/0.55)_0%,rgb(15_111_134/0.85)_22%,rgb(6_26_43/0.95)_100%)] opacity-0 shadow-[inset_0_1px_0_rgb(234_246_247/0.5)] transition-[translate,width,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.25,1)] data-[pronto=true]:opacity-100 group-data-[agua=viva]/abas:opacity-0! motion-reduce:transition-none',
  aba: cva(
    'relative flex flex-1 cursor-pointer flex-col items-center justify-center rounded-full text-center transition-[color,min-height] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda sm:flex-none',
    {
      variants: {
        ativa: {
          true: 'text-espuma [text-shadow:0_1px_8px_rgb(2_8_18/0.65)]',
          // Apagada mas legível: letra clara com sombra escura, sem reflexo por cima.
          false: 'text-espuma/85 [text-shadow:0_1px_6px_rgb(2_8_18/0.9)] hover:text-espuma',
        },
        // Fixa no topo depois de rolar: mais baixa, para não cobrir o conteúdo.
        compacta: {
          true: 'min-h-9 px-2.5 py-1 sm:px-6',
          false: 'min-h-12 px-4 py-1.5 sm:px-7',
        },
      },
      defaultVariants: { compacta: false },
    },
  ),
  // Compacta, o nome cabe numa linha só, até no celular.
  titulo: cva('font-semibold leading-tight text-balance', {
    variants: {
      compacta: {
        true: 'whitespace-nowrap text-xs sm:text-sm',
        false: 'text-sm sm:text-base',
      },
    },
    defaultVariants: { compacta: false },
  }),
  apoio: cva(
    'mt-0.5 text-[0.625rem] font-medium uppercase leading-tight tracking-[0.18em] sm:text-[0.6875rem]',
    {
      variants: {
        ativa: { true: 'text-onda', false: 'text-neblina' },
      },
    },
  ),
}
