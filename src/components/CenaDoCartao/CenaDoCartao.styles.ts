import { cva } from 'class-variance-authority'

export const cenaDoCartaoStyles = {
  // Tela cheia (área do time por dentro): a página fica do tamanho da janela e o
  // conteúdo ocupa toda a parte de baixo do cabeçalho.
  pagina: cva('relative isolate flex flex-col overflow-hidden bg-abismo', {
    variants: { cheia: { true: 'h-dvh', false: 'min-h-dvh' } },
    defaultVariants: { cheia: false },
  }),
  // O mesmo mar do site, em WebGL e calmo: aqui a onda não vem, só o mar
  // aberto, o céu e o código correndo na água. Sem WebGL, fica o horizonte em CSS.
  mar: 'pointer-events-none absolute inset-0 -z-20',
  // Escurece o alto e o pé para o cabeçalho e o cartão lerem bem sobre a água.
  veu: 'pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(2_8_18/0.6)_0%,rgb(2_8_18/0)_24%,rgb(2_8_18/0)_66%,rgb(2_8_18/0.7)_100%)]',
  topo: cva(
    'mx-auto flex w-full items-center justify-between gap-4 px-5 sm:px-10',
    {
      variants: {
        cheia: {
          true: 'max-w-none py-3 sm:px-6 sm:py-3.5',
          false: 'max-w-[90rem] py-5 sm:py-7',
        },
      },
      defaultVariants: { cheia: false },
    },
  ),
  marca:
    'rounded-sm font-display text-xl font-extrabold tracking-tight text-espuma [font-stretch:110%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:text-2xl',
  sigla: 'text-onda',
  atalhos: 'flex items-center gap-2 sm:gap-3',
  // O botão extra é o principal do cabeçalho quando existe.
  acao: 'cursor-pointer rounded-full border border-onda/60 bg-onda/10 px-4 py-2 text-xs font-semibold text-onda backdrop-blur-md transition-colors duration-300 hover:bg-onda hover:text-abismo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:text-sm',
  // Com o botão extra ao lado, no celular o atalho para o site cede o lugar.
  atalho: cva(
    'rounded-full border border-espuma/20 bg-abismo/40 px-4 py-2 text-xs font-medium text-espuma backdrop-blur-md transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:text-sm',
    {
      variants: { comAcao: { true: 'max-sm:hidden', false: '' } },
      defaultVariants: { comAcao: false },
    },
  ),
  conteudo: cva('flex min-h-0 flex-1 flex-col', {
    variants: {
      cheia: {
        true: 'px-3 pb-3 sm:px-5 sm:pb-5',
        false: 'items-center justify-center px-5 pt-2 pb-8 sm:pb-16',
      },
    },
    defaultVariants: { cheia: false },
  }),
  titulo: 'sr-only',
}
