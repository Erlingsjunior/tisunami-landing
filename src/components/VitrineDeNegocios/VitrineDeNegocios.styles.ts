import { cva } from 'class-variance-authority'

const foco =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda'

/**
 * Entrada e saída de cada parte da cena: ao trocar de negócio, a cena sai
 * (some, desliza e embaça) e a nova entra subindo, uma parte depois da outra.
 */
const entra =
  'transition-[opacity,translate,filter] duration-500 ease-out motion-reduce:transition-none starting:translate-y-4 starting:opacity-0 starting:blur-sm group-data-[saindo=true]/palco:-translate-x-6 group-data-[saindo=true]/palco:opacity-0 group-data-[saindo=true]/palco:blur-sm group-data-[saindo=true]/palco:delay-0 group-data-[saindo=true]/palco:duration-300'

/**
 * O cartão da vez cresce e brilha; os outros recuam e escurecem um pouco.
 * (Escurece com filtro, não com opacidade: a opacidade dos cartões é do GSAP.)
 */
const vivo =
  'transition-[scale,filter,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'

/** A ampola de vidro das abas de água do site. */
const ampola =
  'border border-espuma/[0.14] bg-[linear-gradient(180deg,rgb(234_246_247/0.07),rgb(234_246_247/0.02))] shadow-[inset_0_1px_0_rgb(234_246_247/0.22),inset_0_-1px_0_rgb(2_8_18/0.6),0_24px_60px_-18px_rgb(2_8_18/0.9)] backdrop-blur-2xl backdrop-saturate-150'

/** A água simples (CSS) enquanto a água viva (WebGL) não liga. */
const aguaSimples =
  'bg-[linear-gradient(180deg,rgb(47_240_222/0.55)_0%,rgb(15_111_134/0.85)_22%,rgb(6_26_43/0.95)_100%)] shadow-[inset_0_1px_0_rgb(234_246_247/0.5)]'

export const vitrineDeNegociosStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  luz: 'luz-submersa pointer-events-none absolute inset-0',
  miolo: 'relative mx-auto flex w-full max-w-[90rem] flex-col gap-12',

  // ── Abertura: título forte + benefícios (ritmo das seções do site) ────────
  abertura: 'flex flex-col gap-12',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  beneficios: 'grid list-none gap-6 p-0 md:grid-cols-2 xl:grid-cols-4',
  beneficio:
    'cartao-vivo flex flex-col gap-3 rounded-[1.5rem] border border-espuma/12 bg-profundo/60 p-7 transition-colors duration-500 hover:border-onda/45',
  beneficioIcone:
    'flex size-11 shrink-0 items-center justify-center rounded-2xl bg-onda/12 text-onda',
  beneficioSvg: 'size-5',
  beneficioTitulo:
    'font-display text-2xl font-extrabold uppercase leading-tight text-espuma [font-stretch:108%]',
  beneficioCorpo: 'text-base leading-relaxed text-neblina',

  // ── Negócios: abas na ampola, com a água viva que corre até a escolhida ──
  abasTrilho:
    '-mx-5 overflow-x-auto px-5 py-3 [scrollbar-width:none] [mask-image:linear-gradient(90deg,transparent,#000_5rem,#000_calc(100%-5rem),transparent)] sm:-mx-10 sm:px-10',
  abas: `group/abas relative isolate mx-auto flex w-max gap-1 rounded-full p-1.5 ${ampola}`,
  abasBrilho:
    'pointer-events-none absolute inset-x-5 top-px h-1/2 rounded-t-full bg-[linear-gradient(180deg,rgb(234_246_247/0.12),transparent)]',
  /** A água viva (WebGL, a mesma das abas da página). */
  aguaViva:
    'pointer-events-none absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-700 group-data-[agua=viva]/abas:opacity-100',
  abaAgua: `pointer-events-none absolute inset-y-1.5 left-0 -z-10 w-[var(--largura,0px)] translate-x-[var(--x,0px)] rounded-full opacity-0 transition-[translate,width,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.25,1)] data-[pronta=true]:opacity-100 group-data-[agua=viva]/abas:opacity-0! motion-reduce:transition-none ${aguaSimples}`,
  aba: `chip-vivo relative flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-500 sm:px-5 ${foco} aria-selected:text-espuma aria-selected:[text-shadow:0_1px_8px_rgb(2_8_18/0.65)] aria-[selected=false]:text-neblina aria-[selected=false]:hover:text-espuma`,
  abaIcone: 'text-base leading-none',

  // ── Palco: o fluxo (cliente → chat → Suíte → equipe) ─────────────────────
  palco:
    'group/palco relative grid touch-pan-y items-start gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)_minmax(0,1fr)] lg:items-stretch lg:gap-x-14',

  cartaz: `flex flex-col gap-5 md:col-span-2 md:flex-row md:items-center lg:col-span-1 lg:flex-col lg:items-stretch ${entra}`,
  quadro: `relative overflow-hidden rounded-[1.5rem] border border-espuma/12 shadow-[0_30px_80px_-40px_rgb(47_240_222/45%)] md:w-1/2 lg:w-full ${vivo} group-data-[foco=cliente]/palco:scale-[1.02] group-data-[foco=cliente]/palco:border-onda/50 group-data-[foco=suite]/palco:scale-[0.96] group-data-[foco=suite]/palco:brightness-75 group-data-[foco=equipe]/palco:scale-[0.96] group-data-[foco=equipe]/palco:brightness-75`,
  /** A foto "respira": um zoom bem lento enquanto a cena está na tela. */
  foto: 'block aspect-video h-auto w-full scale-110 object-cover transition-[scale] duration-[16000ms] ease-linear starting:scale-100 motion-reduce:scale-100 motion-reduce:transition-none lg:aspect-square',
  fotoSombra:
    'pointer-events-none absolute inset-0 bg-linear-to-t from-abismo/55 via-transparent to-transparent',
  seloDestaque:
    'absolute left-3 top-3 rounded-full bg-onda px-3 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-abismo',
  cartazTexto: 'flex flex-col gap-2 md:flex-1 lg:flex-none',
  cartazNome:
    'font-display text-[clamp(1.5rem,3vw,2.25rem)] font-black uppercase leading-[0.95] text-espuma [font-stretch:108%]',
  cartazResumo: 'text-base leading-relaxed text-neblina',

  /** Rótulo numerado da etapa: acende quando a etapa acontece. */
  passo:
    'group/passo mb-3 flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.24em] text-neblina/60 transition-colors duration-500 data-[aceso=true]:text-espuma',
  passoNumero:
    'grid size-6 place-items-center rounded-full border border-espuma/20 text-[0.6875rem] font-bold tracking-normal text-neblina transition-[background-color,color,box-shadow,border-color] duration-500 group-data-[aceso=true]/passo:border-onda group-data-[aceso=true]/passo:bg-onda group-data-[aceso=true]/passo:text-abismo group-data-[aceso=true]/passo:shadow-[0_0_14px_rgb(47_240_222/0.7)]',

  // ── Telinha da conversa (celular ou tela da mesa) ────────────────────────
  colunaConversa: `delay-150 ${entra}`,
  aparelho: cva(
    `relative mx-auto flex w-full max-w-[22rem] flex-col overflow-hidden bg-card shadow-[0_30px_80px_-30px_rgb(47_240_222/35%)] ${vivo} group-data-[foco=cliente]/palco:scale-[1.03] group-data-[foco=cliente]/palco:shadow-[0_0_0_1px_rgb(47_240_222/0.5),0_30px_90px_-30px_rgb(47_240_222/0.7)] group-data-[foco=suite]/palco:scale-[0.97] group-data-[foco=suite]/palco:brightness-75 group-data-[foco=equipe]/palco:scale-[0.97] group-data-[foco=equipe]/palco:brightness-75`,
    {
      variants: {
        tela: {
          celular: 'rounded-[2.25rem] border-[7px] border-secondary',
          mesa: 'rounded-[1.25rem] border-[10px] border-secondary',
        },
      },
    },
  ),
  pe: 'mx-auto h-4 w-20 rounded-b-xl bg-secondary',
  topo: 'flex items-center gap-3 border-b border-espuma/10 bg-profundo px-4 py-3',
  avatar: 'size-9 shrink-0',
  topoTexto: 'flex min-w-0 flex-col',
  topoNome: 'truncate text-sm font-semibold text-espuma',
  topoStatus: 'flex items-center gap-1.5 text-xs text-onda',
  pontoOnline: 'size-1.5 rounded-full bg-onda motion-safe:animate-pulse',
  /** Altura fixa: a telinha não muda de tamanho; rola como um chat. */
  conversa:
    'flex h-[23rem] list-none flex-col gap-2.5 overflow-y-auto p-0 px-3.5 py-4 [mask-image:linear-gradient(to_bottom,transparent,black_1.25rem)] [scrollbar-width:none] sm:h-[25rem]',
  bolha: cva(
    'relative max-w-[85%] shrink-0 rounded-2xl px-3.5 py-2.5 text-[0.9rem] leading-snug transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none starting:translate-y-2 starting:opacity-0',
    {
      variants: {
        de: {
          cliente: 'self-end rounded-br-md bg-corrente text-espuma',
          bot: 'self-start rounded-bl-md bg-secondary text-espuma',
        },
      },
    },
  ),
  digitando: 'flex h-5 shrink-0 items-center gap-1',
  pontinho: 'size-1.5 rounded-full bg-neblina motion-safe:animate-bounce',
  pontinho2:
    'size-1.5 rounded-full bg-neblina motion-safe:animate-bounce [animation-delay:150ms]',
  pontinho3:
    'size-1.5 rounded-full bg-neblina motion-safe:animate-bounce [animation-delay:300ms]',
  opcoes: 'mt-2 flex flex-wrap gap-1.5',
  opcao:
    'chip-vivo rounded-full border border-onda/50 px-2.5 py-0.5 text-xs font-medium text-onda',

  // ── Suíte e aviso ────────────────────────────────────────────────────────
  coluna: `flex flex-col gap-8 delay-300 ${entra}`,
  blocoSuite: 'flex flex-1 flex-col',
  janela: `cartao-vivo flex flex-1 flex-col overflow-hidden rounded-[1.5rem] border border-espuma/12 bg-profundo/60 ${vivo} group-data-[foco=suite]/palco:scale-[1.03] group-data-[foco=suite]/palco:border-onda/60 group-data-[foco=suite]/palco:shadow-[0_0_0_1px_rgb(47_240_222/0.5),0_30px_90px_-30px_rgb(47_240_222/0.7)] group-data-[foco=cliente]/palco:scale-[0.97] group-data-[foco=cliente]/palco:brightness-75 group-data-[foco=equipe]/palco:scale-[0.97] group-data-[foco=equipe]/palco:brightness-75`,
  janelaTopo: 'flex items-center gap-2 border-b border-espuma/10 px-4 py-3',
  bolinhas: 'flex gap-1.5',
  bolinha: 'size-2.5 rounded-full bg-espuma/15',
  janelaTitulo: 'ms-2 truncate text-sm text-neblina',
  janelaFerramenta: 'font-semibold text-espuma',
  /** Espaço para três itens: a janela não cresce quando um item novo chega. */
  itens: 'flex min-h-[17.5rem] list-none flex-col gap-2 p-4',
  item: cva(
    'flex items-center gap-3 rounded-xl border px-3.5 py-3 transition-[opacity,translate,scale] duration-500 ease-out motion-reduce:transition-none starting:-translate-x-6 starting:scale-95 starting:opacity-0',
    {
      variants: {
        novo: {
          true: 'border-onda/55 bg-onda/8 shadow-[0_0_0_4px_rgb(47_240_222/8%)]',
          false: 'border-espuma/10 bg-card/60',
        },
      },
    },
  ),
  itemHora: 'w-14 shrink-0 font-mono text-sm text-onda',
  itemCorpo: 'flex min-w-0 flex-1 flex-col',
  itemTexto: 'truncate text-sm font-medium text-espuma',
  itemDetalhe: 'truncate text-xs text-neblina',
  itemSelos: 'flex shrink-0 flex-col items-end gap-1',
  seloNovo:
    'flex items-center gap-1.5 rounded-full bg-onda/15 px-2 py-0.5 text-[0.6875rem] font-semibold text-onda',
  seloNovoPulso:
    'size-1.5 rounded-full bg-onda shadow-[0_0_8px_rgb(47_240_222)] motion-safe:animate-pulse',
  estado:
    'rounded-full border border-espuma/15 px-2 py-0.5 text-[0.6875rem] text-espuma',
  /** Rodapé da janela: a Suíte está ligada e mostra os números do dia. */
  sincronia:
    'mt-auto flex items-center justify-between gap-3 border-t border-espuma/10 bg-espuma/[0.02] px-4 py-3 text-xs text-neblina',
  sincroniaAgora: 'flex shrink-0 items-center gap-2',
  sincroniaPonto:
    'size-1.5 rounded-full bg-onda shadow-[0_0_8px_rgb(47_240_222/0.8)] motion-safe:animate-pulse',
  sincroniaResumo: 'truncate font-medium text-espuma/85',
  /** As duas camadas do aviso ocupam o mesmo lugar: a altura nunca muda. */
  aviso: `grid rounded-[1.5rem] border border-espuma/12 bg-profundo/60 p-4 ${vivo} group-data-[foco=equipe]/palco:scale-[1.03] group-data-[foco=equipe]/palco:border-onda/60 group-data-[foco=equipe]/palco:shadow-[0_0_0_1px_rgb(47_240_222/0.5),0_30px_90px_-30px_rgb(47_240_222/0.7)] group-data-[foco=cliente]/palco:scale-[0.97] group-data-[foco=cliente]/palco:brightness-75 group-data-[foco=suite]/palco:scale-[0.97] group-data-[foco=suite]/palco:brightness-75`,
  avisoCamada:
    'col-start-1 row-start-1 flex items-center gap-3 transition-[opacity,translate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none data-[visivel=false]:pointer-events-none data-[visivel=false]:-translate-y-2 data-[visivel=false]:scale-95 data-[visivel=false]:opacity-0',
  /** A equipe online enquanto o aviso não chega (nunca um vazio). */
  equipe: 'flex shrink-0 -space-x-2',
  equipeRosto:
    'size-7 rounded-full border-2 border-profundo bg-linear-to-br from-onda to-corrente',
  equipeRosto2:
    'size-7 rounded-full border-2 border-profundo bg-linear-to-br from-corrente to-mar motion-safe:animate-pulse',
  equipeRosto3:
    'size-7 rounded-full border-2 border-profundo bg-linear-to-br from-espuma/80 to-onda/60',
  avisoEspera: 'flex-1 text-sm text-neblina',
  avisoIcone:
    'flex size-9 shrink-0 origin-top items-center justify-center rounded-full bg-onda/15 text-onda shadow-[0_0_18px_rgb(47_240_222/0.45)]',
  avisoTexto: 'flex min-w-0 flex-col gap-0.5 text-sm',
  avisoQuem: 'font-semibold text-espuma',
  avisoCorpo: 'text-neblina',

  // ── Controles do carrossel: vidro escuro laminado de luz (sem água) ────
  controles: 'flex flex-col items-center gap-3',
  navegacao: 'flex items-center justify-center gap-2 sm:gap-3',
  /** Botão redondo de vidro: borda fina de luz, brilho que corre no hover e halo que cresce. */
  redondo: `contorno-vivo group/botao relative isolate grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-espuma/20 bg-[linear-gradient(180deg,rgb(234_246_247/0.1),rgb(234_246_247/0.02))] text-espuma shadow-[inset_0_1px_0_rgb(234_246_247/0.28),inset_0_-1px_0_rgb(2_8_18/0.6),0_10px_30px_-14px_rgb(47_240_222/0.45)] backdrop-blur-xl transition-[scale,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-onda/45 hover:shadow-[inset_0_1px_0_rgb(234_246_247/0.35),0_0_0_1px_rgb(47_240_222/0.35),0_0_34px_-2px_rgb(47_240_222/0.7)] focus-visible:shadow-[0_0_34px_-2px_rgb(47_240_222/0.7)] active:scale-[0.92] aria-pressed:border-onda/60 aria-pressed:shadow-[0_0_0_1px_rgb(47_240_222/0.6),0_0_22px_-4px_rgb(47_240_222/0.7)] motion-reduce:transition-none ${foco}`,
  /** O brilho que varre o vidro no hover. */
  redondoBrilho:
    'pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-espuma/45 to-transparent opacity-0 transition-[translate,opacity] duration-700 ease-out group-hover/botao:translate-x-[300%] group-hover/botao:opacity-100 group-focus-visible/botao:translate-x-[300%] group-focus-visible/botao:opacity-100 motion-reduce:hidden',
  /** Pulso de luz rápido no clique. */
  redondoOnda:
    'pointer-events-none absolute inset-0 rounded-full border border-onda/80 bg-[radial-gradient(circle,rgb(47_240_222/0.55),transparent_70%)] opacity-0',
  controleIcone: 'relative size-4 drop-shadow-[0_0_6px_rgb(47_240_222/0.45)]',
  /** A pílula dos pontinhos, de vidro, com a barra de luz do negócio da vez. */
  pontos: `group/pontos relative isolate flex items-center rounded-full p-1 ${ampola}`,
  /**
   * A barra de luz: desliza e estica até o ponto novo (a borda da frente sai
   * primeiro, a de trás vem depois) e enche com o tempo da cena.
   */
  luzDoPonto:
    'pointer-events-none absolute top-1/2 left-[var(--esq,0px)] right-[var(--dir,100%)] h-2 -translate-y-1/2 overflow-hidden rounded-full bg-onda/25 opacity-0 shadow-[0_0_10px_rgb(47_240_222/0.55),inset_0_0_0_1px_rgb(47_240_222/0.5)] [transition:left_460ms_cubic-bezier(0.65,0,0.35,1)_var(--atraso-esq,0ms),right_460ms_cubic-bezier(0.65,0,0.35,1)_var(--atraso-dir,0ms),opacity_300ms] data-[pronta=true]:opacity-100 motion-reduce:transition-none',
  /** A parte já cheia da barra (luz forte), crescendo com o tempo da cena. */
  luzCheia:
    'block h-full w-full origin-left scale-x-[var(--progresso,0)] rounded-full bg-linear-to-r from-onda to-espuma shadow-[0_0_12px_rgb(47_240_222/0.9)] transition-[scale] duration-700 ease-out motion-reduce:transition-none',
  ponto: `relative flex h-8 w-6 items-center justify-center rounded-full data-[atual=true]:w-12 ${foco}`,
  pontoMarca:
    'block size-2 rounded-full bg-espuma/30 transition-[background-color,box-shadow,opacity] duration-500 hover:bg-espuma/60 in-data-[atual=true]:opacity-0',
  deslize: 'text-xs text-neblina sm:hidden',

  // ── Fecho da vitrine (painel simples; o clímax da aba é a ChamadaFinal) ──
  chamada:
    'flex flex-col items-start gap-6 rounded-[2rem] border border-espuma/12 bg-profundo/80 p-8 transition-colors duration-500 hover:border-onda/45 sm:p-12 lg:flex-row lg:items-center lg:justify-between',
  chamadaTexto: 'flex max-w-2xl flex-col gap-3',
  chamadaTitulo:
    'font-display text-[clamp(1.75rem,4vw,3rem)] font-black uppercase leading-[0.95] text-espuma [font-stretch:108%] text-balance',
  chamadaCorpo: 'text-base leading-relaxed text-neblina sm:text-lg',
  rodapeTexto: 'max-w-3xl text-sm leading-relaxed text-neblina',
}
