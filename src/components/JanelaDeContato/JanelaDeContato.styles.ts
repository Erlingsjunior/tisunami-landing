// Janela de vidro no meio da tela; no celular vira uma folha que sobe de
// baixo. Entra e sai com transição suave (o <dialog> fica na camada de cima,
// então a página atrás fica inerte e o foco não sai da janela).
export const janelaDeContatoStyles = {
  janela: [
    'fixed inset-0 m-auto h-fit max-h-[calc(100dvh-3rem)] w-[min(46rem,calc(100%-2.5rem))] max-w-none overflow-y-auto overscroll-contain [scrollbar-color:rgb(234_246_247/0.18)_transparent] [scrollbar-width:thin]',
    'rounded-[2rem] border border-espuma/15 bg-profundo/85 p-0 text-espuma shadow-[0_40px_120px_-30px_rgb(47_240_222/0.35)] backdrop-blur-2xl',
    'opacity-0 transition-[opacity,translate,scale,display,overlay] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transition-behavior:allow-discrete] open:opacity-100 starting:open:opacity-0',
    // Computador: sobe um pouco e cresce de leve.
    'sm:[&:not([open])]:translate-y-6 sm:[&:not([open])]:scale-[0.97] sm:starting:open:translate-y-6 sm:starting:open:scale-[0.97]',
    'backdrop:bg-abismo/70 backdrop:opacity-0 backdrop:backdrop-blur-sm backdrop:transition-[opacity,display,overlay] backdrop:duration-500 backdrop:[transition-behavior:allow-discrete] open:backdrop:opacity-100 starting:open:backdrop:opacity-0',
    // Celular: folha encostada embaixo, acima do teclado (--teclado vem do hook).
    'max-sm:mt-auto max-sm:mb-[var(--teclado,0px)] max-sm:max-h-[calc(var(--altura-visivel,100dvh)-0.75rem)] max-sm:w-full max-sm:rounded-b-none max-sm:border-x-0 max-sm:border-b-0 max-sm:[&:not([open])]:translate-y-full max-sm:starting:open:translate-y-full',
    'motion-reduce:transition-none',
  ].join(' '),
  miolo:
    'relative flex flex-col gap-8 px-6 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-9',
  /** Alça da folha (só no celular). */
  alca: 'mx-auto -mt-3 mb-[-0.5rem] block h-1.5 w-12 rounded-full bg-espuma/25 sm:hidden',
  topo: 'flex items-start justify-between gap-6',
  cabecalho: 'flex flex-col gap-3',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(1.75rem,5vw,2.75rem)] font-black uppercase leading-[0.95] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'max-w-xl text-base leading-relaxed text-neblina',
  // O X: vidro claro redondo, como os controles do carrossel.
  fechar:
    'flex size-11 shrink-0 items-center justify-center rounded-full border border-espuma/20 bg-espuma/[0.06] text-espuma backdrop-blur transition-colors duration-300 hover:border-onda/60 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  fecharIcone: 'size-5',
  ou: 'flex items-center gap-4 text-xs font-medium uppercase tracking-[0.28em] text-neblina/70 before:h-px before:flex-1 before:bg-espuma/12 after:h-px after:flex-1 after:bg-espuma/12',
  outra:
    'flex flex-col items-start gap-4 rounded-[1.5rem] border border-espuma/12 bg-abismo/40 p-6',
  outraTexto: 'flex items-start gap-3 text-base leading-relaxed text-neblina',
  outraIcone: 'mt-1 size-5 shrink-0 text-onda',
}
