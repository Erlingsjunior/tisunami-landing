/**
 * Seta viva: traço solto de mão, cor da onda, ponta macia. Tudo é desenhado
 * por cima do conteúdo e não pega clique.
 */
export const setaVivaStyles = {
  /** O SVG que cobre a área toda (o pai precisa ser `relative`). */
  camada:
    'pointer-events-none absolute inset-0 z-10 size-full overflow-visible',
  grupo: 'transition-opacity duration-300',
  /** O caminho apagado, pontilhado, que já mostra para onde a coisa vai. */
  trilho:
    'fill-none [stroke-dasharray:2_9] [stroke-linecap:round] [stroke-width:2] [stroke:rgb(234_246_247/0.22)]',
  /** Brilho borrado embaixo da linha acesa. */
  halo: 'fill-none opacity-0 [stroke-dasharray:1_1] [stroke-linecap:round] [stroke-width:9] [stroke:rgb(47_240_222/0.45)]',
  /** A linha acesa (se desenha da origem até o destino). */
  linha:
    'fill-none opacity-0 [stroke-dasharray:1_1] [stroke-linecap:round] [stroke-width:2.75] [stroke:var(--onda)]',
  /** O brilho que fica correndo pela linha depois que ela acende. */
  brilho:
    'fill-none opacity-0 [stroke-dasharray:0.05_0.2] [stroke-linecap:round] [stroke-width:3] [stroke:var(--espuma)]',
  /** Ponta macia: um "v" arredondado, apagado até a gota chegar. */
  ponta:
    'fill-none opacity-40 transition-[opacity,stroke] duration-300 [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.75] [stroke:rgb(234_246_247/0.4)] data-[acesa=true]:opacity-100 data-[acesa=true]:[stroke:var(--onda)]',
  /** Onda que se abre onde a gota chega. */
  respingo: 'fill-none opacity-0 [stroke-width:2] [stroke:var(--onda)]',
  /** Brilho em volta da gota. */
  haloGota: 'opacity-0 [fill:rgb(47_240_222/0.85)]',
  /** A gota e o rastro de luz atrás dela. */
  gota: 'opacity-0 [fill:var(--espuma)]',
} as const
