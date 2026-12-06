import { cva } from 'class-variance-authority'

/** Some sem sumir do layout: o espaço fica reservado e a cena não pula. */
const surge =
  'transition-[opacity,translate,scale] duration-500 ease-out motion-reduce:transition-none data-[visivel=false]:pointer-events-none data-[visivel=false]:translate-y-2 data-[visivel=false]:opacity-0'

export const vitrineDeNegociosStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  luz: 'luz-submersa pointer-events-none absolute inset-0',
  miolo: 'relative mx-auto flex w-full max-w-[90rem] flex-col gap-10',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',

  // ── Negócios (abas) ──────────────────────────────────────────────────────
  barra: 'flex items-center gap-3',
  abas: '-mx-5 flex flex-1 snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0',
  aba: 'flex shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda aria-selected:border-onda aria-selected:bg-onda/12 aria-selected:text-espuma aria-[selected=false]:border-espuma/12 aria-[selected=false]:text-neblina aria-[selected=false]:hover:border-onda/45 aria-[selected=false]:hover:text-espuma',
  abaIcone: 'text-base leading-none',
  controles: 'hidden shrink-0 gap-2 sm:flex',
  controle:
    'flex size-10 items-center justify-center rounded-full border border-espuma/12 text-neblina transition-colors hover:border-onda/45 hover:text-espuma focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda',
  controleIcone: 'size-4',

  // ── Palco ────────────────────────────────────────────────────────────────
  painel:
    'grid items-start gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-10',
  resumo: 'text-base leading-relaxed text-neblina lg:col-span-2',
  resumoNome: 'font-semibold text-espuma',
  rotuloColuna:
    'mb-3 text-[0.6875rem] font-medium uppercase tracking-[0.24em] text-neblina',

  // ── Telinha da conversa (celular ou tela da mesa) ────────────────────────
  aparelho: cva(
    'relative mx-auto w-full overflow-hidden bg-card shadow-[0_30px_80px_-30px_rgb(47_240_222/35%)]',
    {
      variants: {
        tela: {
          celular:
            'max-w-[22rem] rounded-[2.25rem] border-[7px] border-secondary',
          mesa: 'max-w-[26rem] rounded-[1.5rem] border-[10px] border-secondary',
        },
      },
    },
  ),
  pe: 'mx-auto h-5 w-24 rounded-b-xl bg-secondary',
  topo: 'flex items-center gap-3 border-b border-espuma/10 bg-profundo px-4 py-3',
  avatar: 'size-9 shrink-0',
  topoTexto: 'flex min-w-0 flex-col',
  topoNome: 'truncate text-sm font-semibold text-espuma',
  topoStatus: 'flex items-center gap-1.5 text-xs text-onda',
  pontoOnline: 'size-1.5 rounded-full bg-onda motion-safe:animate-pulse',
  conversa: 'flex flex-col gap-2.5 px-3.5 py-4',
  bolha: cva(
    `relative max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.9rem] leading-snug ${surge}`,
    {
      variants: {
        de: {
          cliente: 'self-end rounded-br-md bg-corrente text-espuma',
          bot: 'self-start rounded-bl-md bg-secondary text-espuma',
        },
      },
    },
  ),
  /** Enquanto o bot "digita", a bolha aparece com os três pontinhos e o texto escondido. */
  bolhaTexto: 'data-[digitando=true]:hidden',
  digitando: 'flex h-5 items-center gap-1',
  pontinho: 'size-1.5 rounded-full bg-neblina motion-safe:animate-bounce',
  pontinho2:
    'size-1.5 rounded-full bg-neblina motion-safe:animate-bounce [animation-delay:150ms]',
  pontinho3:
    'size-1.5 rounded-full bg-neblina motion-safe:animate-bounce [animation-delay:300ms]',
  opcoes: 'mt-2 flex flex-wrap gap-1.5',
  opcao:
    'rounded-full border border-onda/50 px-2.5 py-0.5 text-xs font-medium text-onda',

  // ── Suíte ────────────────────────────────────────────────────────────────
  coluna: 'flex flex-col gap-6',
  janela:
    'overflow-hidden rounded-[1.25rem] border border-espuma/12 bg-profundo/70 backdrop-blur',
  janelaTopo: 'flex items-center gap-2 border-b border-espuma/10 px-4 py-3',
  bolinhas: 'flex gap-1.5',
  bolinha: 'size-2.5 rounded-full bg-espuma/15',
  janelaTitulo: 'ms-2 truncate text-sm text-neblina',
  janelaFerramenta: 'font-semibold text-espuma',
  itens: 'flex list-none flex-col gap-2 p-4',
  item: cva(
    `flex items-center gap-3 rounded-xl border px-3.5 py-3 ${surge} data-[visivel=false]:scale-[0.98]`,
    {
      variants: {
        novo: {
          true: 'border-onda/55 bg-onda/8 shadow-[0_0_0_4px_rgb(47_240_222/8%)]',
          false: 'border-espuma/10 bg-card/60',
        },
      },
    },
  ),
  itemHora: 'w-12 shrink-0 font-mono text-sm text-onda',
  itemCorpo: 'flex min-w-0 flex-1 flex-col',
  itemTexto: 'truncate text-sm font-medium text-espuma',
  itemDetalhe: 'truncate text-xs text-neblina',
  itemSelos: 'flex shrink-0 flex-col items-end gap-1',
  selo2:
    'rounded-full bg-onda/15 px-2 py-0.5 text-[0.6875rem] font-semibold text-onda',
  estado:
    'rounded-full border border-espuma/15 px-2 py-0.5 text-[0.6875rem] text-espuma',

  // ── Aviso para a equipe ──────────────────────────────────────────────────
  aviso: `flex items-start gap-3 rounded-[1.25rem] border border-espuma/12 bg-card/80 p-4 ${surge}`,
  avisoIcone:
    'flex size-9 shrink-0 items-center justify-center rounded-full bg-onda/15 text-onda',
  avisoSino: 'size-4',
  avisoTexto: 'flex min-w-0 flex-col gap-0.5 text-sm',
  avisoQuem: 'font-semibold text-espuma',
  avisoCorpo: 'text-neblina',

  rodape:
    'flex flex-wrap items-center justify-between gap-4 border-t border-espuma/10 pt-6',
  rodapeTexto: 'max-w-2xl text-sm leading-relaxed text-neblina',
  pausa:
    'flex items-center gap-2 rounded-full border border-espuma/12 px-4 py-2 text-sm text-neblina transition-colors hover:border-onda/45 hover:text-espuma focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda',
  pausaIcone: 'size-4',
}
