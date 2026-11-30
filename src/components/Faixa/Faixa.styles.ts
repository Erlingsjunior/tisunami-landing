export const faixaStyles = {
  // Respiro entre duas seções de título grande: uma corrente estreita que não para.
  raiz: 'relative overflow-hidden bg-onda py-4 text-abismo sm:py-5',
  // O conteúdo aparece duas vezes em sequência; andar metade da largura fecha o ciclo.
  trilho:
    'flex w-max motion-safe:animate-[faixa-corre_32s_linear_infinite] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center',
  grupo: 'flex shrink-0 list-none items-center p-0',
  // Com "reduzir movimento" a faixa fica parada, então a cópia some.
  copia: 'flex shrink-0 list-none items-center p-0 motion-reduce:hidden',
  item: 'flex items-center gap-6 pl-6 font-display text-base font-black uppercase tracking-wide [font-stretch:112%] sm:gap-9 sm:pl-9 sm:text-xl',
  onda: 'text-abismo/55',
}
