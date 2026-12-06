import { cva } from 'class-variance-authority'

export const conversaDeExemploStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  luz: 'pointer-events-none absolute -left-[20%] top-[10%] size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(47_240_222/0.08),transparent)]',
  miolo:
    'relative mx-auto grid w-full max-w-[90rem] items-start gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20',
  texto: 'flex flex-col gap-6 lg:sticky lg:top-40',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance lg:text-[clamp(2.25rem,4vw,4.25rem)]',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  fonte:
    'chip-vivo inline-flex items-center gap-2 self-start text-sm text-neblina underline decoration-onda/40 underline-offset-4 transition-colors hover:text-onda',
  fonteIcone: 'size-4',
  // A janela da conversa e, embaixo, o app onde o Copilot faz o pedido.
  palco: 'relative flex flex-col',
  // Espaço entre o chat e o app, onde a seta curva passa.
  vao: 'h-16 shrink-0',
  janela:
    'relative overflow-hidden rounded-[1.75rem] border border-espuma/[0.14] bg-[linear-gradient(180deg,rgb(6_26_43/0.9),rgb(2_8_18/0.95))] shadow-[inset_0_1px_0_rgb(234_246_247/0.12),0_40px_90px_-30px_rgb(2_8_18/0.95)]',
  topo: 'flex items-center gap-3 border-b border-espuma/10 px-5 py-4',
  avatar:
    'grid size-9 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#2ff0de,#0f6f86)] text-abismo shadow-[0_0_20px_rgb(47_240_222/0.45)]',
  avatarIcone: 'size-4',
  nome: 'text-sm font-semibold text-espuma',
  status:
    'flex items-center gap-1.5 text-xs text-neblina before:size-1.5 before:rounded-full before:bg-onda before:content-[""]',
  falas: 'flex flex-col gap-4 p-4 sm:p-6',
  fala: cva('fala-surge flex max-w-[94%] flex-col', {
    variants: {
      de: { pessoa: 'self-end', especialista: 'self-start' },
      ordem: {
        0: '[--ordem:0]',
        1: '[--ordem:1]',
        2: '[--ordem:2]',
        3: '[--ordem:3]',
        4: '[--ordem:4]',
        5: '[--ordem:5]',
      },
    },
  }),
  balao: cva(
    'rounded-[1.25rem] px-4 py-3 text-[0.9375rem] leading-relaxed sm:text-base',
    {
      variants: {
        de: {
          pessoa:
            'rounded-br-md border border-espuma/15 bg-espuma/[0.08] text-espuma',
          especialista:
            'rounded-bl-md border border-onda/25 bg-[linear-gradient(180deg,rgb(15_111_134/0.42),rgb(11_58_82/0.3))] text-espuma',
        },
      },
    },
  ),
  passos: 'mt-3 flex list-none flex-col gap-2 p-0',
  passo: 'flex gap-3 text-[0.9375rem] leading-snug text-espuma/90',
  numero:
    'grid size-6 shrink-0 place-items-center rounded-full bg-onda/20 font-mono text-xs text-onda',
  caixa: cva('mt-3 rounded-xl px-3.5 py-3 text-sm leading-snug', {
    variants: {
      tipo: {
        pedido:
          'border border-dashed border-onda/40 bg-abismo/50 text-espuma/90',
        cuidado: 'border border-espuma/10 bg-espuma/[0.04] text-neblina',
      },
    },
  }),
  caixaRotulo: cva(
    'mb-1 block text-[0.625rem] font-semibold uppercase tracking-[0.18em]',
    {
      variants: {
        tipo: { pedido: 'text-onda', cuidado: 'text-espuma/70' },
      },
    },
  ),
  botao:
    'mt-3 inline-flex rounded-full border border-onda/50 bg-onda/10 px-4 py-2 text-sm font-semibold text-onda',
}
