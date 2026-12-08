import { cva } from 'class-variance-authority'

// O mesmo vidro da ampola das abas (AbasDeAgua): borda de luz fina em cima,
// sombra funda embaixo. Dentro, cheio até a borda, o mesmo mar da aba aberta
// (PilulaDeAgua). No hover a água balança e a luz cresce (contorno-vivo).
const vidro =
  'border border-espuma/[0.18] shadow-[inset_0_1px_0_rgb(234_246_247/0.3),inset_0_-1px_0_rgb(2_8_18/0.6),0_24px_60px_-18px_rgb(2_8_18/0.9)]'

export const botaoDeAguaStyles = {
  raiz: cva(
    `chip-vivo contorno-vivo group/pilula relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-abismo font-semibold text-white [text-shadow:0_1px_2px_rgb(2_8_18/0.95),0_0_12px_rgb(2_8_18/0.8)] transition-[box-shadow,translate,opacity] duration-500 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda disabled:cursor-progress disabled:opacity-60 disabled:hover:translate-y-0 motion-reduce:transition-none ${vidro}`,
    {
      variants: {
        // Os dois são cheios de água (decisão do Erling): o principal só
        // brilha um pouco mais, já parado.
        variante: {
          cheio:
            'shadow-[inset_0_1px_0_rgb(234_246_247/0.3),0_0_0_1px_rgb(47_240_222/0.3),0_14px_44px_-14px_rgb(47_240_222/0.6)] hover:shadow-[inset_0_1px_0_rgb(234_246_247/0.4),0_0_0_1px_rgb(47_240_222/0.6),0_0_38px_-2px_rgb(47_240_222/0.75),0_18px_50px_-14px_rgb(47_240_222/0.85)] focus-visible:shadow-[0_0_38px_-2px_rgb(47_240_222/0.75)]',
          vidro:
            'hover:shadow-[inset_0_1px_0_rgb(234_246_247/0.4),0_0_0_1px_rgb(47_240_222/0.5),0_0_32px_-4px_rgb(47_240_222/0.6),0_18px_50px_-18px_rgb(47_240_222/0.6)] focus-visible:shadow-[0_0_32px_-4px_rgb(47_240_222/0.6)]',
        },
        tamanho: {
          normal: 'min-h-14 px-8 text-base max-sm:w-full sm:text-lg',
          // Discreto, para ações dentro de telas de trabalho (área do time, suíte).
          pequeno: 'min-h-9 px-4 text-sm',
          // A chamada final da página: maior, para ser o clímax.
          grande:
            'min-h-16 px-10 text-lg max-sm:w-full sm:min-h-20 sm:px-14 sm:text-2xl',
        },
      },
      defaultVariants: { tamanho: 'normal' },
    },
  ),
  // Faixa de luz que atravessa o vidro no hover/foco.
  varre:
    'pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[160%] -skew-x-[20deg] bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.3),transparent)] transition-transform duration-[900ms] ease-out group-hover/pilula:translate-x-[420%] group-focus-visible/pilula:translate-x-[420%] motion-reduce:hidden',
  // Se o rótulo precisar de duas linhas (celular estreito), quebra centrado e
  // equilibrado, nunca uma palavra sozinha embaixo.
  rotulo: 'relative text-balance text-center leading-tight',
  icone: 'relative size-4 shrink-0',
  seta: 'relative size-5 transition-transform duration-500 group-hover/pilula:translate-x-0.5 group-hover/pilula:-translate-y-0.5',
}
