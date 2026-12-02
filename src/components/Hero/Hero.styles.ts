import { cva } from 'class-variance-authority'

export const heroStyles = {
  // Seção alta: o palco gruda na tela enquanto o scroll comanda a cena
  // (só o mar, o título, a onda, a frase e o fechamento).
  raiz: 'relative h-[380vh] bg-abismo',
  palco: 'sticky top-0 h-dvh overflow-hidden',
  // Escurece o lado do texto sem esconder o mar.
  sombra:
    'aguarda-js pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(2_8_18/0.78)_0%,rgb(2_8_18/0.35)_48%,transparent_78%)] max-lg:bg-[linear-gradient(0deg,rgb(2_8_18/0.86)_0%,rgb(2_8_18/0.4)_55%,transparent_85%)]',
  conteudo:
    'aguarda-js relative z-10 mx-auto flex h-full w-full max-w-[90rem] flex-col justify-end gap-5 px-5 pb-[13dvh] sm:gap-6 sm:px-10 lg:justify-center lg:pb-40 lg:pt-16',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2.25rem,min(9.6vw,12.4dvh),8.75rem)] lg:text-[clamp(2.25rem,min(9.6vw,10.2dvh),8.75rem)] font-black uppercase leading-[0.98] tracking-[-0.02em] text-espuma [font-stretch:100%] lg:[font-stretch:110%] text-balance',
  // A máscara corta a linha na entrada; a folga em cima preserva os acentos
  // e a de baixo, a cedilha. As margens negativas mantêm o entrelinha.
  mascara:
    '-mt-[0.2em] -mb-[0.15em] block overflow-hidden pt-[0.2em] pb-[0.18em]',
  linha: cva('block will-change-transform', {
    variants: {
      destaque: {
        true: 'text-onda [font-stretch:108%] lg:[font-stretch:125%]',
        false: '',
      },
    },
    defaultVariants: { destaque: false },
  }),
  apoio: 'max-w-xl text-base leading-relaxed text-neblina sm:text-lg',
  // O convite fica no centro da tela, grande, com um halo que respira.
  acoes:
    'flex justify-center pt-5 sm:pt-8 lg:absolute lg:inset-x-0 lg:bottom-28 lg:pt-0',
  acao: 'halo-respira inline-flex min-h-16 items-center gap-4 rounded-full group bg-onda px-10 text-lg font-bold sm:min-h-[4.5rem] sm:px-14 sm:text-xl text-abismo transition-[scale,background-color,box-shadow] duration-300 hover:scale-[1.05] hover:bg-espuma hover:shadow-[0_0_44px_rgb(47_240_222/0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma active:scale-[0.98]',
  seta: 'size-5 motion-safe:animate-bounce transition-transform duration-300 group-hover:translate-y-1',
  // Decorativa: não pode ficar na frente do botão e roubar o mouse.
  dica: 'pointer-events-none absolute inset-x-0 bottom-7 z-10 flex flex-col items-center gap-3 text-[0.6875rem] uppercase tracking-[0.3em] text-espuma/80 sm:bottom-9',
  dicaTraco: 'h-9 w-px bg-espuma/50',
  // Frase que surge no meio da rolagem, com a onda já de pé.
  manifesto:
    'pointer-events-none invisible absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center font-display text-[clamp(2rem,7.4vw,7rem)] font-black uppercase leading-[0.95] tracking-[-0.02em] text-espuma [font-stretch:115%]',
  manifestoLinha: cva('block', {
    variants: { destaque: { true: 'text-onda', false: '' } },
    defaultVariants: { destaque: false },
  }),
  // O véu fecha a cena quando a onda engole a tela.
  veu: 'pointer-events-none absolute inset-0 z-20 bg-abismo opacity-0',
}
