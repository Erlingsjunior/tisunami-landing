// O fecho da página: o mesmo mar da abertura (fundo-mar, linhas de corrente),
// tudo centrado, o botão grande pulsando.
export const chamadaFinalStyles = {
  raiz: 'relative isolate overflow-hidden px-5 pt-28 pb-16 sm:px-10 sm:pt-40 sm:pb-20',
  fundo: 'fundo-mar pointer-events-none absolute inset-0 -z-10 opacity-80',
  // Um sol debaixo d'água atrás do título.
  // Fotos dos negócios se revezando atrás de um vidro escuro, com aurora.
  fotos: 'pointer-events-none absolute -inset-[8%] -z-30',
  foto: 'absolute inset-0 size-full scale-110 object-cover opacity-0 transition-[opacity,scale] duration-[1400ms,7000ms] ease-out data-[atual=true]:scale-100 data-[atual=true]:opacity-60 motion-reduce:transition-none',
  vidro:
    'pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(120%_90%_at_50%_45%,color-mix(in_oklab,var(--abismo)_72%,transparent),var(--abismo)_94%)]',
  aurora: 'pointer-events-none absolute -inset-[10%] -z-10',
  mancha:
    'absolute top-[8%] left-[6%] size-[55%] rounded-full bg-onda/20 blur-[90px] motion-safe:animate-[prova-boia_9s_ease-in-out_infinite]',
  mancha2:
    'absolute right-[6%] bottom-[4%] size-[50%] rounded-full bg-corrente/40 blur-[100px] motion-safe:animate-[prova-boia_11s_ease-in-out_-4s_infinite]',
  luz: 'pointer-events-none absolute top-1/4 left-1/2 -z-10 size-[42rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(47_240_222/0.22),transparent_62%)] blur-2xl',
  corrente:
    'linhas-de-corrente pointer-events-none absolute inset-x-0 bottom-[18%] -z-10 h-48 opacity-25 [--passo:900px] [--tempo:16s]',
  miolo:
    'relative mx-auto flex w-full max-w-5xl flex-col items-center gap-8 text-center',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2.4rem,7.5vw,6rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  // Cada palavra sobe de dentro de uma máscara (CSS, com data-visivel).
  mascara: 'inline-block overflow-hidden pb-[0.08em] align-bottom',
  palavra: 'palavra-surge inline-block',
  // A frase que gira: linha só dela, altura com folga para acentos (Ê, Ç),
  // todas empilhadas na mesma célula (a da vez aparece). Cor da onda, com
  // brilho; a troca é suave: esmaece e sobe um pouquinho.
  gira: 'grid h-[1.3em] w-full place-items-center pt-[0.06em]',
  giraVaga:
    'col-start-1 row-start-1 whitespace-nowrap text-[length:calc(1em*var(--encaixe,1))] leading-none text-onda [text-shadow:0_0_32px_rgb(47_240_222/0.45)]',
  giraOculta: 'invisible',
  linhaDaVaga: 'block! w-full',
  giraPalavra:
    'inline-block motion-safe:animate-[palavra-suave_0.7s_cubic-bezier(0.22,1,0.36,1)_both]',
  leitor: 'sr-only',
  apoio: 'max-w-2xl text-base leading-relaxed text-neblina sm:text-xl',
  // O botão grande com um anel que pulsa, chamando a atenção.
  acao: 'relative mt-2 flex max-sm:w-full',
  pulso:
    'pointer-events-none absolute inset-0 rounded-full border-2 border-onda/70 motion-safe:animate-[chama-pulsa_2.4s_cubic-bezier(0.2,0.6,0.35,1)_infinite]',
  pulsoAtrasado:
    'pointer-events-none absolute inset-0 rounded-full border border-onda/50 motion-safe:animate-[chama-pulsa_2.4s_cubic-bezier(0.2,0.6,0.35,1)_1.2s_infinite]',
  provas: 'flex list-none flex-wrap justify-center gap-3 p-0',
  prova: 'chip-vivo',
  provaBoia:
    'inline-flex items-center gap-2 rounded-full border border-onda/25 bg-onda/[0.07] px-4 py-2 text-sm text-espuma backdrop-blur-sm motion-safe:animate-[prova-boia_5s_ease-in-out_infinite] sm:text-base',
  provaIcone: 'size-4 text-onda',
  // Letreiro pequeno de chips, com as pontas sumindo no mar.
  letreiro:
    'relative mt-16 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] sm:mt-20',
  trilho:
    'flex w-max gap-3 motion-safe:animate-[faixa-corre_38s_linear_infinite] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center',
  grupo: 'flex shrink-0 list-none gap-3 p-0',
  copia: 'flex shrink-0 list-none gap-3 p-0 motion-reduce:hidden',
  chip: 'rounded-full border border-espuma/12 bg-profundo/70 px-4 py-1.5 text-sm text-neblina whitespace-nowrap',
}
