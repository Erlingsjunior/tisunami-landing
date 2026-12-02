import { cva } from 'class-variance-authority'

export const produtoSecaoStyles = {
  raiz: 'relative bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  miolo: 'mx-auto flex w-full max-w-[90rem] flex-col gap-12',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  lista: cva('grid list-none gap-6 p-0', {
    variants: {
      formato: {
        passos: 'md:grid-cols-2 xl:grid-cols-4',
        grade: 'md:grid-cols-2 xl:grid-cols-3',
      },
    },
  }),
  item: 'flex flex-col gap-3 rounded-[1.5rem] border border-espuma/12 bg-profundo/60 p-7 transition-colors duration-500 hover:border-onda/45',
  ordem: 'font-mono text-sm text-onda',
  itemTitulo:
    'font-display text-2xl font-extrabold uppercase leading-tight text-espuma [font-stretch:108%]',
  itemDescricao: 'text-base leading-relaxed text-neblina',
}
