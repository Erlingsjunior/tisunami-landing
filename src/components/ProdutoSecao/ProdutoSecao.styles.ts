import { cva } from 'class-variance-authority'

export const produtoSecaoStyles = {
  raiz: 'relative bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  nota: 'chip-vivo mx-auto max-w-2xl rounded-full border border-onda/25 bg-onda/[0.06] px-6 py-3 text-center text-sm text-espuma/90 sm:text-base',
  miolo: 'mx-auto flex w-full max-w-[90rem] flex-col gap-12',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  palco: 'relative',
  lista: cva('grid list-none items-stretch gap-6 p-0', {
    variants: {
      formato: {
        // Quantos couberem na linha, sem coluna vazia (3 ou 4 passos).
        passos: 'md:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]',
        grade: 'md:grid-cols-2 xl:grid-cols-3',
      },
    },
  }),
  item: cva(
    'cartao-vivo group/cartao flex flex-col gap-3 rounded-[1.5rem] border bg-profundo/60 p-7 transition-colors duration-500 hover:border-onda/45',
    {
      variants: {
        // Cartão que abre: o foco do teclado contorna o cartão inteiro.
        abre: {
          true: 'cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-onda',
          false: '',
        },
        aberto: { true: 'border-onda/45', false: 'border-espuma/12' },
      },
    },
  ),
  ordem: 'font-mono text-sm text-onda',
  itemTitulo:
    'font-display text-2xl font-extrabold uppercase leading-tight text-espuma [font-stretch:108%]',
  itemDescricao: 'text-base leading-relaxed text-neblina',
  // O título vira o botão do cartão; o ::after dele cobre o cartão todo, então
  // clicar em qualquer ponto abre. O foco aparece no cartão inteiro.
  gatilho:
    "flex w-full cursor-pointer items-start justify-between gap-4 text-left after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none",
  // O "+" que vira "×" quando o cartão abre.
  sinal: cva(
    "relative mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border text-onda transition-[rotate,border-color,box-shadow,background-color] duration-500 group-hover/cartao:border-onda/60 group-hover/cartao:bg-onda/10 group-hover/cartao:shadow-[0_0_18px_rgb(47_240_222/0.45)] before:font-sans before:text-xl before:font-light before:leading-none before:content-['+'] motion-reduce:transition-none",
    {
      variants: {
        aberto: { true: 'rotate-45 border-onda/60', false: 'border-espuma/15' },
      },
    },
  ),
  // Abre e fecha deslizando: a grade vai de 0fr a 1fr (sem medir altura em JS).
  gaveta: cva(
    'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
    {
      variants: {
        aberto: {
          true: 'grid-rows-[1fr] opacity-100',
          false: 'grid-rows-[0fr] opacity-0',
        },
      },
    },
  ),
  gavetaMiolo: 'min-h-0 overflow-hidden',
  detalhe:
    'mt-1 border-t border-espuma/10 pt-4 text-base leading-relaxed text-espuma/85',
  exemplo:
    'mt-4 rounded-2xl border border-onda/20 bg-onda/[0.06] px-4 py-3 text-[0.9375rem] leading-snug text-espuma/90',
  exemploRotulo:
    'mb-1 block text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-onda',
}
