import { cva } from 'class-variance-authority'

const vidro = 'rounded-2xl border border-onda/20 bg-abismo/75 backdrop-blur-xl'
// sem largura, espaço nem tamanho de letra: quem usa escolhe (sem brigar com o padrão)
const campoSolto =
  'rounded-lg border border-espuma/15 bg-espuma/[0.06] text-espuma outline-none transition-colors placeholder:text-neblina/50 focus:border-onda'
const campo = `${campoSolto} w-full px-3 py-2 text-sm`
const botaoCheio =
  'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-onda px-4 py-2 text-sm font-semibold text-abismo transition-[background-color,box-shadow] duration-300 hover:bg-espuma hover:shadow-[0_0_28px_rgb(47_240_222/0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espuma disabled:cursor-not-allowed disabled:opacity-50'
const botaoVidro =
  'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-onda/40 bg-onda/[0.12] px-3 py-1.5 text-xs font-semibold text-espuma transition-colors duration-300 hover:border-onda hover:bg-onda/25 focus-visible:outline-2 focus-visible:outline-onda disabled:cursor-not-allowed disabled:opacity-50'

// A suíte em tela cheia: menu dos módulos, o módulo aberto e a Marina ao lado.
export const suiteStyles = {
  raiz: cva('flex min-h-0 w-full flex-1 gap-3 max-lg:flex-col', {
    variants: {
      // arrastando uma borda: nada seleciona texto nem rouba o ponteiro
      arrastando: {
        true: 'cursor-col-resize select-none [&_iframe]:pointer-events-none',
        false: '',
      },
    },
  }),
  menu: cva(
    `${vidro} relative flex shrink-0 flex-col gap-1 p-3 transition-[width] duration-200 lg:w-[var(--largura-do-menu)] max-lg:flex-row max-lg:items-center max-lg:overflow-x-auto max-lg:p-2`,
    { variants: { soIcones: { true: 'lg:px-2', false: '' } } },
  ),
  marca: cva('px-2 pb-3 max-lg:hidden', {
    variants: { soIcones: { true: 'lg:hidden', false: '' } },
  }),
  marcaSelo:
    'text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-onda',
  marcaNome:
    'mt-1 font-display text-lg font-black uppercase leading-tight text-espuma [font-stretch:110%]',
  modulo: cva(
    'inline-flex w-full cursor-pointer items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-xl px-3 py-2 text-left text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-onda max-lg:w-auto',
    {
      variants: {
        ativo: {
          true: 'bg-onda text-abismo shadow-[0_0_24px_rgb(47_240_222/0.35)]',
          false: 'text-neblina hover:bg-espuma/[0.08] hover:text-espuma',
        },
        soIcones: { true: 'lg:justify-center lg:px-0', false: '' },
      },
    },
  ),
  moduloIcone: 'size-4 shrink-0',
  moduloNome: cva('truncate', {
    variants: { soIcones: { true: 'lg:sr-only', false: '' } },
  }),
  menuPe: cva('mt-auto flex flex-col gap-0.5 max-lg:hidden', {
    variants: { soIcones: { true: 'items-center', false: '' } },
  }),
  menuBotao:
    'inline-flex w-full cursor-pointer items-center justify-start gap-2 overflow-hidden whitespace-nowrap rounded-xl px-3 py-2 text-xs text-neblina transition-colors hover:bg-espuma/[0.06] hover:text-onda focus-visible:outline-2 focus-visible:outline-onda',
  // a borda que se puxa para mudar a largura (só no computador)
  puxador: cva(
    'absolute top-3 bottom-3 z-10 w-3 cursor-col-resize rounded-full outline-none after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-onda/0 after:transition-colors hover:after:bg-onda/60 focus-visible:after:bg-onda max-lg:hidden',
    {
      variants: {
        lado: { direita: '-right-2', esquerda: '-left-2' },
      },
    },
  ),
  miolo: `${vidro} flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden`,
  topo: 'flex flex-wrap items-center justify-between gap-3 border-b border-espuma/10 px-5 py-3',
  titulo:
    'font-display text-xl font-black uppercase leading-none text-espuma [font-stretch:110%]',
  descricao: 'mt-1 text-xs text-neblina',
  aviso:
    'rounded-full border border-onda/30 bg-onda/10 px-3 py-1 text-[0.6875rem] font-medium text-onda',
  corpo: 'min-h-0 flex-1 overflow-y-auto p-5',
  // o atendente do negócio: preso ao lado ou flutuando
  atendente: cva(
    'flex flex-col overflow-hidden motion-safe:animate-in motion-safe:fade-in',
    {
      variants: {
        modo: {
          lado: `${vidro} relative shrink-0 lg:w-[var(--largura-do-atendente)] max-lg:h-[70dvh]`,
          flutuante:
            'fixed z-50 h-[min(36rem,calc(100dvh-6rem))] rounded-2xl border border-onda/30 bg-abismo/90 shadow-[0_24px_80px_rgb(0_0_0/0.55)] backdrop-blur-2xl motion-safe:zoom-in-95',
        },
      },
    },
  ),
  atendenteTopo: cva(
    'flex items-center gap-2.5 border-b border-espuma/10 px-3 py-2.5',
    {
      variants: {
        movel: {
          true: 'cursor-grab touch-none active:cursor-grabbing',
          false: '',
        },
      },
    },
  ),
  atendenteRosto:
    'grid size-8 shrink-0 place-items-center rounded-full bg-onda/20 text-onda shadow-[0_0_18px_rgb(47_240_222/0.3)]',
  atendenteNome: 'block text-sm font-semibold text-espuma',
  atendenteNegocio: 'block truncate text-[0.6875rem] text-neblina',
  iconeBotao:
    'grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-neblina transition-colors hover:bg-espuma/10 hover:text-espuma focus-visible:outline-2 focus-visible:outline-onda',
  iconeBotaoCheio:
    'grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-onda text-abismo transition-[background-color,box-shadow] hover:bg-espuma hover:shadow-[0_0_20px_rgb(47_240_222/0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espuma',
  atendenteAbas: 'flex gap-1 border-b border-espuma/10 px-2 py-1.5',
  atendenteAba: cva(
    'inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-onda',
    {
      variants: {
        ativa: {
          true: 'bg-onda/15 text-espuma',
          false: 'text-neblina hover:text-espuma',
        },
      },
    },
  ),
  contadorPequeno:
    'grid min-w-4 place-items-center rounded-full bg-onda px-1 text-[0.625rem] font-bold leading-4 text-abismo',
  fluxo:
    'flex min-h-0 flex-1 list-none flex-col-reverse gap-2 overflow-y-auto p-3',
  avisoItem:
    'motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2',
  avisoCartao: cva(
    'flex w-full flex-col gap-1 rounded-xl border-l-2 bg-espuma/[0.04] px-3 py-2 text-left text-[0.8125rem] leading-snug text-espuma transition-colors enabled:cursor-pointer enabled:hover:bg-espuma/[0.08] focus-visible:outline-2 focus-visible:outline-onda',
    {
      variants: {
        tom: {
          novo: 'border-onda',
          ok: 'border-[#7dffb2]',
          alerta: 'border-[#ff8f7a] bg-[#ff8f7a]/[0.06]',
          cliente: 'border-[#8fb8ff] bg-[#8fb8ff]/[0.06]',
          info: 'border-espuma/30',
        },
      },
    },
  ),
  avisoHora: 'self-end font-mono text-[0.625rem] text-neblina',
  apresentacao:
    'rounded-xl border border-onda/20 bg-onda/[0.06] px-3 py-2 text-xs leading-relaxed text-neblina',
  perguntas: 'flex flex-wrap gap-1.5 border-t border-espuma/10 px-3 py-2.5',
  chip: 'cursor-pointer rounded-full border border-onda/35 px-3 py-1 text-xs text-espuma transition-colors hover:border-onda hover:bg-onda/15 focus-visible:outline-2 focus-visible:outline-onda',
  clienteDica:
    'border-b border-espuma/10 bg-[#8fb8ff]/[0.06] px-3 py-2 text-[0.6875rem] leading-relaxed text-neblina',
  // a conversa com o dono: cada cliente com a sua cor (--cor), nome e rosto
  divisao: cva('flex min-h-0 flex-1 flex-col', {
    variants: {
      dividido: { true: '[&>*]:basis-1/2', false: '' },
    },
  }),
  metade: 'flex min-h-0 flex-1 flex-col',
  avatar: cva(
    'grid shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--cor,#2ff0de)] object-cover font-bold text-abismo shadow-[0_0_14px_color-mix(in_srgb,var(--cor,#2ff0de)_45%,transparent)]',
    {
      variants: {
        pequeno: {
          true: 'size-5 text-[0.5625rem]',
          false: 'size-8 text-[0.6875rem]',
        },
      },
    },
  ),
  falaCliente:
    'flex max-w-[92%] items-end gap-2 self-start motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3',
  balaoCliente:
    'flex flex-col gap-1 rounded-2xl rounded-bl-md border-l-2 border-[var(--cor,#8fb8ff)] bg-[color-mix(in_srgb,var(--cor,#8fb8ff)_13%,transparent)] px-3 py-2 text-[0.8125rem] leading-snug text-espuma',
  nomeDoCliente:
    'flex items-center justify-between gap-3 text-[0.6875rem] font-bold text-[var(--cor,#8fb8ff)]',
  enviada:
    'flex max-w-[88%] flex-col gap-0.5 self-start rounded-2xl rounded-tl-md border border-dashed border-[color-mix(in_srgb,var(--cor)_45%,transparent)] bg-espuma/[0.03] px-3 py-1.5 text-[0.75rem] leading-snug text-neblina motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2',
  enviadaPara:
    'text-[0.625rem] font-semibold uppercase tracking-wider text-[var(--cor)]',
  enviadaTexto: 'line-clamp-4 whitespace-pre-line hover:line-clamp-none',
  quemFalou:
    'mb-0.5 block text-[0.625rem] font-semibold uppercase tracking-wider text-onda',
  atenderBotao:
    'mt-1 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-[var(--cor,#8fb8ff)] px-3 py-1 text-[0.6875rem] font-bold text-abismo transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-espuma disabled:cursor-default disabled:opacity-60',
  direto:
    'flex min-h-0 flex-1 flex-col border-t-2 border-[var(--cor,#8fb8ff)] bg-[color-mix(in_srgb,var(--cor,#8fb8ff)_6%,transparent)] motion-safe:animate-in motion-safe:slide-in-from-bottom-6',
  diretoTopo: 'flex items-center gap-2.5 border-b border-espuma/10 px-3 py-2',
  diretoTitulo:
    'block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-neblina',
  focoChip:
    'inline-flex items-center gap-1.5 rounded-full border border-[var(--cor)] bg-[color-mix(in_srgb,var(--cor)_15%,transparent)] py-0.5 pr-1 pl-0.5 text-xs font-semibold text-espuma',
  focoTirar:
    'grid size-4 cursor-pointer place-items-center rounded-full text-neblina hover:bg-espuma/15 hover:text-espuma',
  fala: cva(
    'max-w-[85%] rounded-2xl px-3 py-2 text-[0.8125rem] leading-snug motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2',
    {
      variants: {
        quem: {
          dono: 'self-end rounded-br-md bg-onda/25 text-espuma',
          atendente: 'self-start rounded-bl-md bg-espuma/[0.07] text-espuma',
        },
      },
    },
  ),
  digitando:
    'flex gap-1 py-1 [&>span]:size-1.5 [&>span]:rounded-full [&>span]:bg-neblina [&>span]:motion-safe:animate-bounce [&>span:nth-child(2)]:[animation-delay:120ms] [&>span:nth-child(3)]:[animation-delay:240ms]',
  escrever: 'flex items-center gap-2 border-t border-espuma/10 p-2.5',
  bolha:
    'fixed right-5 bottom-5 z-50 grid size-14 cursor-pointer place-items-center rounded-full bg-onda text-abismo shadow-[0_0_32px_rgb(47_240_222/0.45)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda motion-safe:animate-in motion-safe:zoom-in-75',
  contador:
    'absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-[#ff8f7a] px-1 text-[0.6875rem] font-bold leading-5 text-abismo',
  // peças dos módulos
  grade: 'grid gap-3 sm:grid-cols-2 xl:grid-cols-4',
  cartao: 'rounded-2xl border border-espuma/10 bg-espuma/[0.04] p-4',
  numero:
    'mt-2 font-display text-3xl font-black leading-none text-espuma [font-stretch:110%]',
  rotulo:
    'text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-neblina',
  secao: 'mt-6',
  secaoTitulo:
    'mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-onda',
  lista: 'flex list-none flex-col gap-1.5 p-0',
  linha:
    'flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl border border-espuma/10 bg-espuma/[0.03] px-4 py-2.5 text-sm text-espuma',
  linhaFraca: 'text-xs text-neblina',
  selo: cva(
    'rounded-full px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wider',
    {
      variants: {
        tom: {
          bot: 'bg-onda/20 text-onda',
          balcao: 'bg-espuma/10 text-neblina',
          alerta: 'bg-[#ff8f7a]/15 text-[#ffb3a3]',
          ok: 'bg-[#7dffb2]/15 text-[#9dffc6]',
        },
      },
    },
  ),
  acoes: 'flex flex-wrap items-center gap-1.5',
  botaoCheio,
  botaoVidro,
  campo,
  campoSolto,
  formLinha: 'flex flex-wrap items-end gap-2',
  formCampo: 'flex min-w-[9rem] flex-1 flex-col gap-1',
  // agenda
  agenda: 'overflow-x-auto',
  agendaGrade: 'grid min-w-[40rem] gap-px rounded-xl bg-espuma/10',
  agendaCabeca:
    'bg-abismo/95 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-onda',
  agendaHora:
    'bg-abismo/90 px-2 py-2 text-right font-mono text-[0.6875rem] text-neblina',
  agendaVaga:
    'group min-h-11 cursor-pointer bg-abismo/80 p-1 text-left transition-colors hover:bg-onda/10 focus-visible:outline-2 focus-visible:outline-onda',
  agendaMais: 'text-[0.6875rem] text-neblina/0 group-hover:text-onda',
  agendaCartao: cva(
    'w-full rounded-lg px-2 py-1 text-left text-xs leading-tight',
    {
      variants: {
        situacao: {
          marcado: 'bg-onda/25 text-espuma',
          atendido:
            'bg-[#7dffb2]/15 text-[#c8ffe0] line-through decoration-[#7dffb2]/50',
          cancelado: 'hidden',
        },
      },
    },
  ),
  navDia: 'mb-4 flex flex-wrap items-center gap-2',
  // a grade da agenda: hora (ou dia) × pessoa (ou lugar), com os blocos por cima
  grade2:
    'relative grid min-w-[36rem] gap-px rounded-xl bg-espuma/10 [grid-auto-rows:minmax(1.75rem,auto)]',
  pontoCor: 'inline-block size-2 shrink-0 rounded-full',
  agendaFechada:
    'pointer-events-none truncate bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.03)_0_6px,transparent_6px_12px)] px-1.5 py-1 text-[0.625rem] text-neblina/70',
  bloco: cva(
    'z-[1] m-0.5 flex cursor-pointer flex-col gap-0.5 overflow-hidden rounded-lg border-l-2 px-2 py-1 text-left text-[0.6875rem] leading-tight transition-[box-shadow,filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-onda motion-safe:animate-in motion-safe:fade-in',
    {
      variants: {
        situacao: {
          marcado: 'border-onda bg-onda/20 text-espuma',
          confirmado: 'border-[#7dffb2] bg-[#7dffb2]/15 text-espuma',
          atendido: 'border-espuma/30 bg-espuma/[0.06] text-neblina',
          faltou:
            'border-[#ff8f7a] bg-[#ff8f7a]/10 text-[#ffb3a3] line-through',
          cancelado: 'hidden',
        },
        selecionado: {
          true: 'shadow-[0_0_0_2px_rgb(47_240_222),0_0_22px_rgb(47_240_222/0.4)]',
          false: '',
        },
      },
    },
  ),
  blocoTitulo: 'truncate font-semibold',
  blocoLinha: 'truncate text-[0.625rem] opacity-80',
  blocoNome:
    'cursor-pointer truncate rounded px-1 text-left text-[0.625rem] hover:bg-espuma/15',
  agora:
    'pointer-events-none z-[2] h-0.5 self-start bg-[#ff8f7a] shadow-[0_0_10px_#ff8f7a]',
  erro: 'rounded-lg border border-[#ff8f7a]/40 bg-[#ff8f7a]/10 px-3 py-2 text-xs text-[#ffb3a3]',
  radio:
    'cursor-pointer rounded-full border border-espuma/20 px-3 py-1.5 text-xs text-neblina transition-colors has-[:checked]:border-onda has-[:checked]:bg-onda/20 has-[:checked]:text-espuma has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-onda',
  cartaoBotao:
    'cursor-pointer rounded-2xl border border-espuma/10 bg-espuma/[0.04] p-4 text-left transition-colors hover:border-onda/40 hover:bg-onda/[0.06] focus-visible:outline-2 focus-visible:outline-onda',
  // barrinhas dos últimos e próximos dias
  barras: 'flex h-36 items-end gap-2',
  barraColuna: 'flex h-full flex-1 flex-col items-center justify-end gap-1',
  barraValor: 'font-mono text-[0.625rem] text-neblina',
  barra:
    'w-full min-h-0.5 rounded-t-md bg-gradient-to-t from-onda/40 to-onda transition-[height] duration-500',
  barraDia: 'text-[0.625rem] uppercase text-neblina',
  // ficha (clientes, equipe): duas colunas, a lista e o detalhe
  duasColunas: 'grid gap-4 lg:grid-cols-[minmax(16rem,22rem)_1fr]',
  item: cva(
    'flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-left text-sm text-espuma transition-colors focus-visible:outline-2 focus-visible:outline-onda',
    {
      variants: {
        ativo: {
          true: 'border-onda/60 bg-onda/10',
          false: 'border-espuma/10 bg-espuma/[0.03] hover:border-onda/30',
        },
      },
    },
  ),
  ficha:
    'flex flex-col gap-4 rounded-2xl border border-espuma/10 bg-espuma/[0.03] p-4',
  fichaTopo: 'flex flex-wrap items-center gap-3',
  gostos: 'flex flex-wrap gap-1.5',
  gosto:
    'inline-flex items-center gap-1 rounded-full border border-onda/30 bg-onda/10 px-2.5 py-0.5 text-xs text-espuma',
  // a festa quando a tarefa acaba
  festa:
    'pointer-events-none fixed inset-x-0 top-1/3 z-50 mx-auto w-fit rounded-full bg-onda px-6 py-3 font-display text-lg font-black uppercase text-abismo shadow-[0_0_60px_rgb(47_240_222/0.7)] motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:fade-in',
  etapas: 'mt-2 flex w-full list-none flex-col gap-1 p-0 pl-9',
  etapa: 'flex items-center gap-2 text-xs text-neblina',
  semana: 'grid grid-cols-2 gap-1.5 sm:grid-cols-4 2xl:grid-cols-7',
  vazio: 'text-sm text-neblina',
  total:
    'font-display text-4xl font-black leading-none text-onda [font-stretch:110%]',
  marcar: 'mb-4 rounded-2xl border border-onda/30 bg-onda/[0.08] p-4',
  // tarefas: lista ou cards, com o tique
  tarefasTopo: 'flex flex-wrap items-end gap-3',
  jeitos:
    'inline-flex shrink-0 gap-1 rounded-full border border-espuma/15 bg-espuma/[0.04] p-1',
  jeito: cva(
    'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-onda',
    {
      variants: {
        ativo: {
          true: 'bg-onda/20 text-espuma',
          false: 'text-neblina hover:text-espuma',
        },
      },
    },
  ),
  tarefas: cva('list-none p-0', {
    variants: {
      jeito: {
        lista: 'flex flex-col gap-1.5',
        cards: 'grid gap-3 sm:grid-cols-2 xl:grid-cols-3',
      },
    },
  }),
  tarefa: cva(
    'flex items-center gap-3 rounded-xl border text-sm text-espuma transition-[background-color,border-color,opacity] duration-300 motion-safe:animate-in motion-safe:fade-in',
    {
      variants: {
        jeito: {
          lista: 'px-4 py-2.5',
          cards: 'min-h-28 flex-wrap content-between p-4',
        },
        feita: {
          true: 'border-espuma/5 bg-espuma/[0.02]',
          false: 'border-espuma/10 bg-espuma/[0.04] hover:border-onda/30',
        },
      },
    },
  ),
  tique: cva(
    'grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda',
    {
      variants: {
        feita: {
          true: 'border-onda bg-onda text-abismo shadow-[0_0_16px_rgb(47_240_222/0.45)]',
          false:
            'border-espuma/30 text-transparent hover:border-onda hover:text-onda/60',
        },
      },
    },
  ),
  tarefaTexto: cva('min-w-0 flex-1', {
    variants: {
      // nos cards o texto ocupa a linha e os selos descem
      jeito: { lista: '', cards: 'basis-[calc(100%-2.5rem)]' },
      feita: {
        true: 'text-neblina line-through decoration-onda/50',
        false: '',
      },
    },
  }),
  // catálogo: serviços em cards, com preço compacto, descrição e observação
  servicos: 'grid list-none gap-3 p-0 md:grid-cols-2 2xl:grid-cols-3',
  servico:
    'flex flex-col gap-3 rounded-2xl border border-espuma/10 bg-espuma/[0.04] p-4 transition-colors duration-300 hover:border-onda/30',
  servicoTopo: 'flex items-start justify-between gap-3',
  servicoNome: 'text-sm font-semibold text-espuma',
  servicoCampo: 'flex flex-col gap-1',
  preco:
    'inline-flex shrink-0 items-center gap-1 rounded-lg border border-espuma/15 bg-espuma/[0.06] pl-2.5 text-xs text-neblina focus-within:border-onda',
  precoCampo:
    'w-16 bg-transparent py-1.5 pr-2 text-right text-sm font-semibold text-espuma outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none',
}
