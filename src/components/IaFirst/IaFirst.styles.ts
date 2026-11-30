import { cva } from 'class-variance-authority'

export const iaFirstStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-36',
  luz: 'pointer-events-none absolute -right-[25%] top-[8%] size-[80vw] rounded-full bg-[radial-gradient(closest-side,rgb(47_240_222/0.09),transparent)]',
  miolo: 'relative mx-auto flex w-full max-w-[90rem] flex-col gap-16 lg:gap-24',
  cabecalho: 'flex flex-col gap-5',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2.25rem,6.4vw,5.5rem)] font-black uppercase leading-[0.94] tracking-[-0.02em] text-espuma [font-stretch:108%] text-balance',
  linha: cva('block', {
    variants: {
      destaque: { true: 'text-onda lg:[font-stretch:122%]', false: '' },
    },
    defaultVariants: { destaque: false },
  }),
  descricao: 'max-w-2xl text-base leading-relaxed text-neblina sm:text-xl',
  // A esteira: as estações ficam sobre um trilho que o scroll enche de corrente.
  esteira: 'relative grid list-none gap-12 p-0 lg:grid-cols-3 lg:gap-10',
  trilho:
    'pointer-events-none absolute bg-espuma/15 max-lg:bottom-0 max-lg:left-[17px] max-lg:top-0 max-lg:w-px lg:left-1/2 lg:top-[17px] lg:h-px lg:w-screen lg:-translate-x-1/2',
  // A mesma linha de fluxo do resto do site acompanha o trilho, em duas camadas.
  fluxo: cva(
    'linhas-de-corrente absolute inset-x-0 top-1/2 -translate-y-1/2 max-lg:hidden',
    {
      variants: {
        camada: {
          frente: 'h-36 opacity-35 [--passo:760px] [--tempo:12s]',
          fundo: 'h-56 opacity-15 [--passo:1180px] [--tempo:26s]',
        },
      },
    },
  ),
  // --fluxo (0 a 1) é animado pelo hook; sem JS o trilho já nasce cheio.
  corrente:
    'absolute inset-0 bg-onda shadow-[0_0_18px_rgb(47_240_222/0.85)] [--fluxo:1] max-lg:origin-top max-lg:[scale:1_var(--fluxo)] lg:origin-left lg:[scale:var(--fluxo)_1]',
  etapa: 'relative flex flex-col gap-4 max-lg:pl-16 lg:pt-20 lg:pr-6',
  no: cva(
    'absolute left-0 top-0 grid size-9 place-items-center rounded-full border bg-abismo text-onda',
    {
      variants: {
        destaque: {
          true: 'border-onda shadow-[0_0_22px_rgb(47_240_222/0.7)]',
          false: 'border-espuma/45',
        },
      },
      defaultVariants: { destaque: false },
    },
  ),
  // Cadeado desenhado com duas peças: o arco gira e abre quando a corrente chega.
  cadeado: 'relative block h-[17px] w-[14px]',
  // Sem JS (ou com "reduzir movimento") ele já nasce aberto.
  cadeadoArco:
    'absolute left-1/2 top-0 h-[9px] w-[10px] -translate-x-1/2 rounded-t-full border-2 border-b-0 border-current [transform:rotate(28deg)] [transform-origin:100%_100%]',
  cadeadoCorpo:
    'absolute bottom-0 left-0 h-[9px] w-full rounded-[3px] bg-current',
  papel:
    'flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-neblina sm:text-xs',
  ordem: 'font-mono text-onda',
  etapaTitulo: cva(
    'font-display text-[clamp(1.75rem,3.1vw,3rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] [font-stretch:112%]',
    {
      variants: { destaque: { true: 'text-onda', false: 'text-espuma' } },
      defaultVariants: { destaque: false },
    },
  ),
  etapaDescricao: 'max-w-md text-base leading-relaxed text-neblina sm:text-lg',
  itens: 'mt-2 flex list-none flex-col gap-3 p-0',
  item: 'flex items-baseline gap-3 border-t border-espuma/10 pt-3 text-base text-espuma sm:text-lg',
  itemMarca: 'font-mono text-sm text-onda',
  // Fecho: a metade vazada vem da esquerda, a cheia da direita, e se juntam.
  fecho:
    'flex flex-col font-display text-[clamp(1.75rem,5.6vw,5.25rem)] font-black uppercase leading-[0.96] tracking-[-0.02em] [font-stretch:112%]',
  fechoLinha: cva('block will-change-transform', {
    variants: {
      destaque: {
        true: 'text-onda lg:text-right',
        false:
          'text-transparent [-webkit-text-stroke:1.5px_var(--espuma)] sm:[-webkit-text-stroke:2px_var(--espuma)]',
      },
    },
    defaultVariants: { destaque: false },
  }),
}
