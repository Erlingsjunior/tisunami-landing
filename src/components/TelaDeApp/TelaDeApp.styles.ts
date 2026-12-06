// A janelinha de um app do Microsoft 365 com o Copilot agindo: o pedido
// chega, o Copilot pensa e o resultado aparece item por item.
export const telaDeAppStyles = {
  raiz: 'cartao-vivo flex w-full flex-1 flex-col overflow-hidden rounded-[1.25rem] border border-espuma/12 bg-[linear-gradient(170deg,rgb(11_58_82/0.6),rgb(2_8_18/0.92))] shadow-[0_30px_70px_-30px_rgb(2_8_18/0.95),0_0_50px_-20px_rgb(47_240_222/0.35)]',
  barra:
    'flex items-center gap-2 border-b border-espuma/10 bg-abismo/50 px-4 py-2.5',
  pontos: 'flex gap-1',
  ponto: 'size-2 rounded-full bg-espuma/20',
  app: 'ml-1 text-xs font-semibold tracking-wide text-espuma',
  copilot:
    'ml-auto flex items-center gap-1.5 rounded-full bg-onda/15 px-2.5 py-1 text-[0.6875rem] font-semibold text-onda',
  copilotIcone: 'size-3.5 motion-safe:animate-pulse',
  corpo: 'flex flex-col gap-3 p-4',
  pedido:
    'vivo-surge rounded-xl border border-dashed border-onda/40 bg-abismo/60 px-3 py-2 text-[0.8125rem] leading-snug text-neblina',
  pensando: 'vivo-surge flex items-center gap-1.5 text-xs text-onda',
  pensandoPonto: 'size-1.5 rounded-full bg-onda motion-safe:animate-bounce',
  titulo:
    'vivo-surge text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-onda',
  itens: 'flex list-none flex-col gap-2 p-0',
  item: 'vivo-surge flex items-center gap-2.5 text-[0.8125rem] text-espuma',
  marca:
    'grid size-4 shrink-0 place-items-center rounded-full bg-onda text-abismo',
  marcaIcone: 'size-3',
  nome: 'w-20 shrink-0 truncate',
  trilho: 'h-2.5 flex-1 overflow-hidden rounded-full bg-espuma/10',
  barraValor:
    'barra-cresce block h-full rounded-full bg-[linear-gradient(90deg,#0f6f86,#2ff0de)] shadow-[0_0_10px_rgb(47_240_222/0.6)]',
}
