// O fluxo do Especialista como uma fileira de telinhas ligadas por setas
// vivas: no celular desce, na tela larga anda para o lado. Cada etapa surge
// na sua vez (vivo-surge, em styles.css) e age dentro da tela.
export const fluxoAoVivoStyles = {
  raiz: 'relative flex flex-col items-stretch lg:flex-row',
  // O espaço entre duas telas, onde a seta curva passa.
  vao: 'h-16 shrink-0 lg:h-auto lg:w-16',
  etapa: 'vivo-surge flex min-w-0 flex-1 flex-col gap-3',
  rotulo:
    'flex items-center gap-2 text-[0.6875rem] lg:min-h-9 font-semibold uppercase tracking-[0.2em] text-onda',
  numero:
    'grid size-6 place-items-center rounded-full bg-onda font-mono text-[0.6875rem] text-abismo shadow-[0_0_14px_rgb(47_240_222/0.6)]',
  // A moldura de cada telinha (a do app vem pronta do TelaDeApp).
  tela: 'cartao-vivo flex flex-1 flex-col gap-3 rounded-[1.25rem] border border-espuma/12 bg-[linear-gradient(170deg,rgb(11_58_82/0.55),rgb(2_8_18/0.9))] p-4 shadow-[0_30px_70px_-30px_rgb(2_8_18/0.95)]',
  autor:
    'text-[0.625rem] font-medium uppercase tracking-[0.16em] text-neblina/80',
  pergunta:
    'vivo-surge self-end rounded-[1.1rem] rounded-br-md border border-espuma/15 bg-espuma/[0.08] px-3.5 py-2.5 text-[0.875rem] leading-snug text-espuma',
  cursor:
    'ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-onda motion-safe:animate-pulse',
  passos: 'flex list-none flex-col gap-2 p-0',
  passo: 'vivo-surge flex gap-2 text-[0.8125rem] leading-snug text-espuma/90',
  passoNumero:
    'grid size-5 shrink-0 place-items-center rounded-full bg-onda/20 font-mono text-[0.625rem] text-onda',
  pedido:
    'vivo-surge rounded-xl border border-dashed border-onda/40 bg-abismo/60 px-3 py-2 text-[0.75rem] leading-snug text-neblina',
  pedidoRotulo:
    'mb-1 block text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-onda',
  pessoa: 'vivo-surge flex items-center gap-3',
  pessoaAvatar:
    'grid size-10 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#2f7bff,#ff8a3d)] font-display text-sm font-black text-white shadow-[0_0_20px_rgb(37_115_249/0.5)]',
  pessoaNome: 'text-sm font-semibold text-espuma',
  pessoaStatus:
    'flex items-center gap-1.5 text-xs text-neblina before:size-1.5 before:rounded-full before:bg-[#3ddc84] before:shadow-[0_0_8px_#3ddc84] before:content-[""] motion-safe:before:animate-pulse',
  fala: 'vivo-surge rounded-[1.1rem] rounded-bl-md border border-[#2f7bff]/35 bg-[#2f7bff]/12 px-3.5 py-2.5 text-[0.875rem] leading-snug text-espuma',
}
