export const janelaStyles = {
  // <dialog> nativo: o navegador cuida do foco preso, do Esc e do fundo.
  raiz: 'm-auto max-h-[88dvh] w-[min(92vw,42.5rem)] overflow-y-auto rounded-[2rem] border border-onda/30 bg-profundo p-0 text-espuma shadow-[0_40px_160px_-40px_rgb(47_240_222/0.6)] backdrop:bg-abismo/80 backdrop:backdrop-blur-sm open:animate-in open:fade-in open:zoom-in-95 open:duration-300',
  miolo: 'flex flex-col gap-5 p-7 sm:p-12',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(1.875rem,5vw,3rem)] font-black uppercase leading-[0.95] text-espuma [font-stretch:112%] text-balance',
  paragrafo: 'text-base leading-relaxed text-neblina sm:text-lg',
  acoes: 'flex flex-wrap items-center gap-4 pt-4',
  acao: 'inline-flex min-h-12 items-center rounded-full bg-onda px-7 text-base font-semibold text-abismo transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma',
  fechar:
    'inline-flex min-h-12 items-center rounded-full border border-espuma/25 px-7 text-base font-medium text-espuma transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
}
