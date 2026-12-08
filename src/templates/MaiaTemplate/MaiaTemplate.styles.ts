export const maiaTemplateStyles = {
  raiz: 'relative flex min-h-dvh flex-col overflow-hidden bg-abismo px-4 pb-6 pt-5 sm:px-8',
  luz: 'luz-submersa pointer-events-none absolute inset-0',
  miolo:
    'relative mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5',
  topo: 'flex flex-wrap items-end justify-between gap-x-6 gap-y-2',
  marca:
    'text-sm font-medium text-neblina underline-offset-4 transition-colors hover:text-espuma hover:underline',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-xs',
  titulo:
    'font-display text-[clamp(1.75rem,4.5vw,3rem)] font-black uppercase leading-[0.95] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'max-w-3xl text-base leading-relaxed text-neblina',
  // A janela ocupa a tela: é o lugar de conversar à vontade.
  moldura:
    'h-[max(32rem,calc(100dvh-15rem))] w-full overflow-hidden rounded-2xl border border-espuma/15 bg-profundo/70 shadow-2xl backdrop-blur-sm',
  frame: 'block size-full border-0 bg-transparent',
  dormindo:
    'flex size-full flex-col items-center justify-center gap-4 p-8 text-center',
  dormindoIcone: 'size-10 text-onda motion-safe:animate-pulse',
  dormindoTitulo:
    'font-display text-2xl font-extrabold text-espuma [font-stretch:108%] text-balance',
  dormindoTexto: 'max-w-sm text-base leading-relaxed text-neblina',
  abrindo:
    'grid size-full place-items-center text-sm text-neblina motion-safe:animate-pulse',
  aviso: 'text-center text-xs leading-relaxed text-neblina sm:text-sm',
}
