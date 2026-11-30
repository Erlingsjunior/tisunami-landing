import { cva } from 'class-variance-authority'

export const cartaoTemplateStyles = {
  pagina: 'relative isolate flex min-h-dvh flex-col overflow-hidden bg-abismo',
  // O mesmo mar do site, parado: horizonte, luz e a corrente passando.
  fundo: 'fundo-mar pointer-events-none absolute inset-0 -z-10',
  luz: 'luz-submersa pointer-events-none absolute inset-0 -z-10',
  corrente:
    'pointer-events-none absolute inset-x-0 top-[50%] -z-10 h-[20vh] opacity-60',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-full', {
    variants: {
      camada: {
        frente: 'top-[12%] opacity-45 [--passo:760px] [--tempo:12s]',
        fundo: '-top-[8%] opacity-20 [--passo:1180px] [--tempo:34s]',
      },
    },
  }),
  topo: 'mx-auto flex w-full max-w-[90rem] items-center justify-between px-5 py-5 sm:px-10 sm:py-7',
  marca:
    'rounded-sm font-display text-xl font-extrabold tracking-tight text-espuma [font-stretch:110%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:text-2xl',
  sigla: 'text-onda',
  atalho:
    'rounded-full border border-espuma/20 bg-abismo/40 px-4 py-2 text-xs font-medium text-espuma backdrop-blur-md transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:text-sm',
  conteudo:
    'flex flex-1 flex-col items-center justify-center px-5 pt-2 pb-12 sm:pb-16',
  titulo: 'sr-only',
}
