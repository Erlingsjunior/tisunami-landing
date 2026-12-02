import { cva } from 'class-variance-authority'

export const produtoPlanosStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  luz: 'luz-submersa pointer-events-none absolute inset-0 opacity-70',
  miolo: 'relative mx-auto flex w-full max-w-[90rem] flex-col gap-12',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  grade: 'grid gap-6 md:grid-cols-2 xl:grid-cols-4',
  plano: cva('flex flex-col gap-6 rounded-[1.75rem] border p-7', {
    variants: {
      destaque: {
        true: 'border-onda bg-corrente/20 shadow-[0_0_40px_rgb(47_240_222/0.15)]',
        false: 'border-espuma/12 bg-profundo/60',
      },
    },
  }),
  nome: 'font-display text-2xl font-extrabold uppercase text-espuma [font-stretch:110%]',
  preco: 'font-display text-5xl font-black text-espuma [font-stretch:108%]',
  periodo: 'text-sm text-neblina',
  itens:
    'flex flex-1 list-none flex-col gap-3 p-0 text-sm leading-relaxed text-neblina',
  item: "relative pl-6 before:absolute before:left-0 before:top-[0.55em] before:size-2 before:rounded-full before:bg-onda before:content-['']",
  acao: cva(
    'inline-flex min-h-12 items-center justify-center rounded-full px-6 text-base font-semibold transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4',
    {
      variants: {
        destaque: {
          true: 'bg-onda text-abismo focus-visible:outline-espuma',
          false:
            'border border-espuma/30 text-espuma hover:border-onda focus-visible:outline-onda',
        },
      },
    },
  ),
  nota: 'text-sm text-neblina',
}
