// Título com uma vaga fixa no meio: o texto de antes e de depois nunca se
// mexe; a palavra da vez entra na vaga com a animação da chamada final e
// cresce ou encolhe (--encaixe, de useEncaixeDaPalavra) até caber, centrada.
export const tituloQueGiraStyles = {
  fixo: 'block',
  // A vaga: uma linha só, altura fixa (a maior palavra cabe), largura toda.
  vaga: 'relative my-[0.06em] grid h-[1.42em] w-full place-items-center overflow-hidden',
  // Todas as palavras na mesma célula, medidas sem quebrar.
  palavra:
    'col-start-1 row-start-1 whitespace-nowrap text-[length:calc(1em*var(--encaixe,1))] leading-none text-onda [text-shadow:0_0_32px_color-mix(in_oklab,currentColor_45%,transparent)]',
  oculta: 'invisible',
  atual:
    'inline-block motion-safe:animate-[palavra-gira_0.75s_cubic-bezier(0.34,1.56,0.64,1)_both]',
  leitor: 'sr-only',
}
