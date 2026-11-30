export const faqStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-36',
  miolo:
    'relative mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20',
  // No desktop o título acompanha a leitura das respostas.
  cabecalho: 'flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'text-balance font-display text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-[0.95] text-espuma [font-stretch:112%]',
  descricao: 'max-w-md text-base leading-relaxed text-neblina sm:text-lg',
  lista: 'flex list-none flex-col border-t border-espuma/15 p-0',
  // Cada pergunta é um <details> nativo: abre com clique ou teclado, sem JS,
  // e o atributo name faz uma fechar quando a outra abre.
  item: 'group border-b border-espuma/15 transition-colors duration-500 open:border-onda/60',
  pergunta:
    'flex cursor-pointer list-none items-baseline gap-4 py-6 text-left text-lg font-semibold text-espuma transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda group-open:text-onda sm:gap-6 sm:py-7 sm:text-xl [&::-webkit-details-marker]:hidden',
  ordem: 'font-mono text-xs font-medium tracking-[0.2em] text-onda',
  texto: 'flex-1 text-balance',
  // O sinal de mais gira e vira um xis quando a resposta abre.
  sinal:
    'grid size-8 shrink-0 translate-y-1 place-items-center self-start rounded-full border border-espuma/20 text-neblina transition-[rotate,color,border-color] duration-500 group-open:rotate-45 group-open:border-onda group-open:text-onda',
  sinalIcone: 'size-3.5',
  resposta:
    'max-w-2xl pb-7 pl-9 text-base leading-relaxed text-neblina motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-500 sm:pb-8 sm:pl-12 sm:text-lg',
}
