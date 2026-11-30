import { cva } from 'class-variance-authority'

export const rodapeStyles = {
  // Fica preso no pé da tela, atrás do conteúdo. Quando a última seção sobe,
  // ele é descoberto de baixo para cima, como a maré recuando.
  raiz: 'sticky bottom-0 z-0 flex min-h-[72dvh] flex-col justify-between gap-12 overflow-hidden bg-profundo px-5 pt-20 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-10 sm:pt-28',
  corrente: 'pointer-events-none absolute inset-x-0 top-0 h-[22vh] opacity-60',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-full', {
    variants: {
      camada: {
        frente: 'top-[10%] opacity-45 [--passo:760px] [--tempo:12s]',
        fundo: '-top-[10%] opacity-20 [--passo:1180px] [--tempo:34s]',
      },
    },
  }),
  topo: 'relative mx-auto grid w-full max-w-[90rem] gap-10 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-24',
  chamada:
    'max-w-2xl text-balance font-display text-[clamp(1.5rem,3.4vw,3rem)] font-black uppercase leading-[0.95] text-espuma [font-stretch:112%]',
  navegacao: 'flex list-none flex-col gap-3 p-0 text-base sm:text-lg',
  link: 'rounded-sm text-neblina transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  // A marca fecha a página de ponta a ponta.
  marca:
    'relative mx-auto w-full max-w-[90rem] font-display text-[clamp(2.5rem,11.5vw,11.5rem)] font-black leading-[0.8] tracking-[-0.03em] whitespace-nowrap text-espuma [font-stretch:118%]',
  // O símbolo entra na linha do nome: o T.I da onda tem a altura das letras e
  // assenta na mesma linha de base; a crista sobe acima do nome.
  simbolo:
    'mr-[0.03em] -mb-[0.19em] inline-block h-[1.54em] w-auto align-baseline drop-shadow-[0_0_2.5rem_rgb(47_240_222/0.3)]',
  sigla: 'text-onda',
  base: 'relative mx-auto flex w-full max-w-[90rem] flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-espuma/10 pt-6 text-sm text-neblina',
  // Volta ao começo: a seta sobe dentro do botão, como quem volta à superfície.
  voltar:
    'group order-first flex w-full items-center justify-center gap-3 rounded-full font-semibold uppercase tracking-[0.22em] text-espuma transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:order-none sm:w-auto',
  voltarBotao:
    'grid size-11 place-items-center rounded-full border border-onda/50 text-onda transition-[background-color,color,border-color,box-shadow] duration-300 group-hover:border-onda group-hover:bg-onda group-hover:text-abismo group-hover:shadow-[0_0_32px_rgb(47_240_222/0.45)]',
  voltarSeta:
    'size-5 transition-[translate] duration-300 motion-safe:group-hover:-translate-y-0.5',
}
