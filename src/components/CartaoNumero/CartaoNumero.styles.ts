export const cartaoNumeroStyles = {
  raiz: 'relative flex size-full flex-col justify-between overflow-hidden rounded-3xl border border-espuma/20 bg-[linear-gradient(150deg,#0e3447_0%,#071a29_52%,#040e18_100%)] p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85),inset_0_1px_0_rgb(234_246_247/0.08)] select-none sm:p-9',
  // Reflexo que acompanha o ponteiro; --bx e --by são escritos pelo hook do deck.
  brilho:
    'pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--bx,70%)_var(--by,0%),rgb(47_240_222/0.2),transparent_60%)]',
  topo: 'relative flex items-center justify-between gap-4',
  origem:
    'rounded-full border border-onda/40 px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-onda',
  posicao: 'font-display text-sm font-semibold tabular-nums text-neblina',
  centro: 'relative flex flex-col gap-1',
  numero:
    'flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-[clamp(5rem,21vw,11rem)] font-black leading-[0.82] tracking-[-0.03em] text-onda [font-stretch:125%]',
  unidade:
    'text-[clamp(1rem,3.4vw,1.75rem)] font-bold uppercase tracking-[0.02em] text-espuma [font-stretch:100%]',
  rotulo:
    'font-display text-[clamp(1.25rem,3.6vw,2rem)] font-bold leading-tight text-espuma [font-stretch:105%]',
  contexto:
    'relative max-w-xl text-sm leading-relaxed text-neblina sm:text-base',
}
