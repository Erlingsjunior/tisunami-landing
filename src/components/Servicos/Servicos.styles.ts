import { cva } from 'class-variance-authority'

// `motion-safe:lg:` liga a corrente: tela larga e movimento permitido.
// Fora disso (celular ou "reduzir movimento") vira uma pilha comum.
export const servicosStyles = {
  raiz: 'relative bg-abismo',
  palco:
    'relative flex flex-col gap-10 px-5 py-24 sm:px-10 sm:py-32 motion-reduce:lg:mx-auto motion-reduce:lg:max-w-[68.75rem] motion-safe:lg:min-h-dvh motion-safe:lg:justify-center motion-safe:lg:gap-[4dvh] motion-safe:lg:overflow-hidden motion-safe:lg:px-0 motion-safe:lg:pt-24 motion-safe:lg:pb-10',
  // Letreiro gigante ao fundo, andando no sentido contrário ao dos painéis.
  letreiro:
    'pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 whitespace-nowrap font-display text-[min(24vw,34dvh)] font-black uppercase leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(234_246_247/0.06)] [font-stretch:125%] will-change-transform motion-safe:lg:block',
  // Os fios de água que atravessam a seção: os painéis boiam sobre eles.
  corrente:
    'pointer-events-none absolute inset-x-0 top-[34%] hidden h-[38dvh] motion-safe:lg:block',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-full', {
    variants: {
      camada: {
        frente: 'top-[8%] opacity-45 [--passo:760px] [--tempo:12s]',
        meio: 'top-0 opacity-25 [--passo:1100px] [--tempo:21s]',
        fundo: '-top-[14%] opacity-15 [--passo:1560px] [--tempo:34s]',
      },
    },
  }),
  cabecalho:
    'relative flex flex-col gap-4 motion-safe:lg:flex-row motion-safe:lg:items-end motion-safe:lg:mx-auto motion-safe:lg:w-full motion-safe:lg:max-w-[90rem] motion-safe:lg:justify-between motion-safe:lg:gap-10 motion-safe:lg:px-10',
  cabecalhoTexto: 'flex flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] motion-safe:lg:text-[clamp(2rem,min(4.6vw,7.6dvh),4.5rem)] text-balance',
  descricao:
    'max-w-md text-base leading-relaxed text-neblina sm:text-lg motion-safe:lg:pb-1',
  // Faixa dos painéis: é nela que a roda do mouse e o arrasto movem a corrente.
  zona: 'relative motion-safe:lg:cursor-grab motion-safe:lg:touch-pan-y motion-safe:lg:select-none motion-safe:lg:py-6 motion-safe:lg:active:cursor-grabbing',
  trilho:
    'relative flex list-none flex-col gap-6 p-0 motion-safe:lg:w-max motion-safe:lg:flex-row motion-safe:lg:gap-7 motion-safe:lg:px-10',
  // Em destaque fica do tamanho cheio; fora dele o hook encolhe e põe para boiar.
  painel:
    'group relative flex flex-col justify-between gap-12 overflow-hidden rounded-[2rem] border border-espuma/10 bg-profundo/80 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-onda/50 data-[em-foco=true]:border-onda/60 data-[em-foco=true]:shadow-[0_30px_120px_-40px_rgb(47_240_222/0.55)] sm:p-10 motion-safe:lg:h-[min(60dvh,38.75rem)] motion-safe:lg:w-[min(46vw,48.75rem)] motion-safe:lg:shrink-0 motion-safe:lg:will-change-transform',
  numeral:
    'pointer-events-none absolute -top-[0.1em] right-5 font-display text-[clamp(6rem,26vw,9rem)] font-black leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(47_240_222/0.3)] [font-stretch:125%] transition-[-webkit-text-stroke-color] duration-500 group-hover:[-webkit-text-stroke-color:rgb(47_240_222/0.75)] group-data-[em-foco=true]:[-webkit-text-stroke-color:rgb(47_240_222/0.75)] motion-safe:lg:text-[min(9vw,19dvh,11rem)]',
  topo: 'relative flex max-w-[34rem] flex-col gap-4 pt-16 sm:pt-20 motion-safe:lg:pt-[9dvh]',
  painelTitulo:
    'font-display text-[clamp(1.875rem,7vw,3.25rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-espuma [font-stretch:114%] motion-safe:lg:text-[clamp(2rem,min(3.6vw,6.4dvh),3.75rem)]',
  chamada: 'text-lg font-medium leading-snug text-onda sm:text-xl',
  base: 'relative flex flex-col gap-5',
  painelDescricao:
    'max-w-[36rem] text-base leading-relaxed text-neblina motion-safe:lg:text-lg',
  etiquetas: 'flex list-none flex-wrap gap-2 p-0',
  etiqueta:
    'rounded-full border border-espuma/15 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-espuma/85',
  // Mostra em que ponto da corrente a pessoa está.
  controles:
    'relative hidden items-center gap-6 motion-safe:lg:mx-auto motion-safe:lg:flex motion-safe:lg:w-full motion-safe:lg:max-w-[90rem] motion-safe:lg:px-10',
  contador: 'font-mono text-sm tabular-nums text-espuma',
  progresso: 'relative h-px flex-1 bg-espuma/15',
  dica: 'text-[0.6875rem] uppercase tracking-[0.24em] text-neblina',
  setas: 'flex items-center gap-2',
  seta: 'grid size-12 place-items-center rounded-full border border-espuma/20 text-espuma transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  setaIcone: 'size-4',
  progressoCheio:
    'absolute inset-0 origin-left scale-x-0 bg-onda shadow-[0_0_14px_rgb(47_240_222/0.8)]',
}
