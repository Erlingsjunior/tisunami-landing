export const chatAoVivoStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  luz: 'luz-submersa pointer-events-none absolute inset-0',
  miolo:
    'relative mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start',
  texto: 'flex flex-col gap-6 lg:sticky lg:top-40',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance lg:text-[clamp(2.5rem,4.2vw,4.5rem)]',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  // A janela do motor já vem com o tema vidro; aqui só a moldura e a altura.
  janela: 'flex flex-col gap-3',
  moldura:
    'h-[min(44rem,78dvh)] w-full overflow-hidden rounded-[1.75rem] border border-espuma/15 bg-profundo/70 backdrop-blur-sm',
  frame: 'block size-full border-0 bg-transparent',
  // Motor dormindo: nada de erro cru; frase gentil no meio da moldura.
  dormindo:
    'flex size-full flex-col items-center justify-center gap-4 p-8 text-center',
  dormindoIcone: 'size-10 text-onda motion-safe:animate-pulse',
  dormindoTitulo:
    'font-display text-2xl font-extrabold text-espuma [font-stretch:108%] text-balance',
  dormindoTexto: 'max-w-sm text-base leading-relaxed text-neblina',
  abrindo:
    'grid size-full place-items-center text-sm text-neblina motion-safe:animate-pulse',
  aviso: 'text-xs leading-relaxed text-neblina sm:text-sm',
}
