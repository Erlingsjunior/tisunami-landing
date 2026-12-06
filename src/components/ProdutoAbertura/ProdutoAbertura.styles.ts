import { cva } from 'class-variance-authority'

export const produtoAberturaStyles = {
  // pt-52: espaço do cabeçalho fixo e das abas de água por cima.
  raiz: 'relative overflow-hidden bg-abismo px-5 pt-52 pb-24 sm:px-10 sm:pt-60 sm:pb-32',
  fundo: 'fundo-mar pointer-events-none absolute inset-0 opacity-70',
  corrente:
    'linhas-de-corrente pointer-events-none absolute inset-x-0 bottom-[8%] h-48 opacity-20 [--passo:900px] [--tempo:18s]',
  miolo:
    'relative mx-auto grid w-full max-w-[90rem] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16',
  texto: 'flex flex-col gap-7',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2.4rem,8vw,4.75rem)] font-black uppercase leading-[0.9] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance lg:text-[clamp(2.5rem,3.7vw,4.5rem)]',
  linha: cva('block', {
    variants: { destaque: { true: 'text-onda', false: '' } },
    defaultVariants: { destaque: false },
  }),
  apoio: 'max-w-xl text-lg leading-relaxed text-neblina sm:text-xl',
  acoes: 'flex flex-wrap gap-4',
  garantias: 'flex list-none flex-wrap gap-x-6 gap-y-2 p-0',
  garantia:
    'chip-vivo flex items-center gap-2 text-sm text-neblina before:size-1.5 before:rounded-full before:bg-onda before:shadow-[0_0_10px_rgb(47_240_222/0.8)] before:content-[""]',

  // A tela é um objeto 3D que flutua (useObjetoFlutuante escreve --rx, --ry
  // e --luz-x): inclina com o mouse ou o giroscópio, boia sem parar, tem
  // camadas em profundidade, um brilho que corre no vidro e uma poça de luz
  // embaixo que anda para o lado contrário da inclinação.
  palco: 'relative [--rx:0deg] [--ry:0deg] [--luz-x:50] [perspective:1400px]',
  poca: 'pointer-events-none absolute -inset-x-[12%] -bottom-[18%] h-[55%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(47_240_222/0.42),rgb(15_111_134/0.18)_55%,transparent)] blur-2xl [translate:calc(var(--ry)*-2.6)_calc(var(--rx)*2.2)] motion-safe:animate-[poca-respira_6s_ease-in-out_infinite]',
  boia: 'relative [transform-style:preserve-3d] motion-safe:animate-[objeto-boia_6s_ease-in-out_infinite]',
  tela: 'relative flex rounded-[1.75rem] [transform-style:preserve-3d] [transform:rotateX(var(--rx))_rotateY(var(--ry))] shadow-[0_50px_100px_-30px_rgb(2_8_18/0.95),0_0_70px_-10px_rgb(47_240_222/0.28)]',
  vidro:
    'pointer-events-none absolute inset-0 rounded-[1.75rem] border border-espuma/[0.14] bg-[linear-gradient(160deg,rgb(11_58_82/0.55),rgb(6_26_43/0.85)_45%,rgb(2_8_18/0.92))] shadow-[inset_0_1px_0_rgb(234_246_247/0.14)] backdrop-blur-xl',
  brilho:
    'pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem] [transform:translateZ(80px)] before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:skew-x-[-18deg] before:bg-[linear-gradient(90deg,transparent,rgb(234_246_247/0.09),transparent)] before:content-[""] motion-safe:before:animate-[vidro-reflete_7s_ease-in-out_infinite] after:absolute after:inset-0 after:bg-[radial-gradient(60%_80%_at_calc(var(--luz-x)*1%)_0%,rgb(234_246_247/0.10),transparent_70%)] after:content-[""]',
  trilho:
    'hidden w-48 shrink-0 flex-col gap-1 rounded-l-[1.75rem] border-r border-espuma/10 bg-abismo/40 p-4 [transform:translateZ(18px)] sm:flex',
  pontos: 'mb-4 flex gap-1.5',
  ponto: 'size-2.5 rounded-full bg-espuma/20',
  canal: cva('truncate rounded-lg px-3 py-2 text-sm', {
    variants: {
      ativo: {
        true: 'bg-onda/15 font-semibold text-espuma shadow-[inset_0_0_0_1px_rgb(47_240_222/0.3)]',
        false: 'text-neblina/80',
      },
    },
  }),
  conversa: 'flex min-w-0 flex-1 flex-col [transform-style:preserve-3d]',
  topo: 'flex items-center gap-3 border-b border-espuma/10 px-5 py-4 [transform:translateZ(28px)]',
  avatar:
    'grid size-9 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#2ff0de,#0f6f86)] text-abismo shadow-[0_0_20px_rgb(47_240_222/0.45)]',
  avatarIcone: 'size-4',
  nome: 'text-sm font-semibold text-espuma',
  status:
    'flex items-center gap-1.5 text-xs text-neblina before:size-1.5 before:rounded-full before:bg-onda before:content-[""]',
  // As conversas ficam empilhadas na mesma célula (só a da vez aparece): o
  // cartão tem sempre a altura da mais longa e não pula na troca.
  falas: 'grid px-4 py-5 [transform:translateZ(46px)] sm:px-5',
  // Como num chat de verdade, a conversa fica encostada no campo de baixo.
  cena: 'col-start-1 row-start-1 flex flex-col justify-end gap-4',
  cenaOculta: 'invisible',
  fala: cva('fala-surge flex max-w-[92%] flex-col gap-1', {
    variants: {
      de: { pessoa: 'self-end items-end', especialista: 'self-start' },
      ordem: {
        0: '[--ordem:0]',
        1: '[--ordem:1]',
        2: '[--ordem:2]',
        3: '[--ordem:3]',
      },
    },
  }),
  autor:
    'px-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-neblina/80',
  balao: cva('rounded-[1.25rem] px-4 py-3 text-[0.9375rem] leading-snug', {
    variants: {
      de: {
        pessoa:
          'rounded-br-md border border-espuma/15 bg-espuma/[0.08] text-espuma',
        especialista:
          'rounded-bl-md border border-onda/25 bg-[linear-gradient(180deg,rgb(15_111_134/0.45),rgb(11_58_82/0.35))] text-espuma',
      },
    },
  }),
  passos: 'mt-2 flex list-none flex-col gap-1.5 p-0',
  passo: 'flex gap-2.5 text-[0.875rem] leading-snug text-espuma/90',
  numero:
    'grid size-5 shrink-0 place-items-center rounded-full bg-onda/20 font-mono text-[0.6875rem] text-onda',
  pedido:
    'mt-3 rounded-xl border border-dashed border-onda/40 bg-abismo/50 px-3 py-2.5 text-[0.8125rem] leading-snug text-neblina',
  pedidoRotulo:
    'mb-1 block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-onda',
  campo:
    'mx-4 mb-4 flex items-center justify-between gap-3 rounded-full border border-espuma/12 bg-abismo/70 py-2 pr-2 pl-4 text-sm text-neblina/70 shadow-[0_12px_30px_-10px_rgb(2_8_18/0.9)] [transform:translateZ(64px)] sm:mx-5 sm:mb-5',
  enviar: 'grid size-8 place-items-center rounded-full bg-onda text-abismo',
  enviarIcone: 'size-4',
  /** Conversa nova quando a palavra do título troca (styles.css: cena-nova). */
  cenaNova: 'cena-nova',
}
