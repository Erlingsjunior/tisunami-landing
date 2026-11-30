const campo =
  'block w-full rounded-none border-0 border-b border-espuma/20 bg-transparent px-0 pt-2 pb-3 text-lg text-espuma outline-none transition-colors duration-300 placeholder:text-neblina/35 hover:border-espuma/45 focus:border-onda aria-invalid:border-[#ff8f7a]'

export const geradorDeCartaoStyles = {
  // O painel boia sobre o mar com o mesmo corpo do cartão.
  raiz: 'w-[min(92vw,27rem)] rounded-[1.4rem] border border-onda/25 bg-[radial-gradient(120%_90%_at_18%_0%,rgb(10_48_64/0.92)_0%,rgb(5_26_40/0.94)_40%,rgb(2_8_18/0.96)_80%)] p-7 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9),0_0_70px_-24px_rgb(47_240_222/0.4)] backdrop-blur-md motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-8 motion-safe:duration-700 sm:p-9',
  carregando:
    'py-10 text-center text-sm text-neblina motion-safe:animate-pulse',
  selo: 'text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-onda',
  titulo:
    'mt-3 text-balance font-display text-3xl font-black uppercase leading-[0.95] text-espuma [font-stretch:112%]',
  descricao: 'mt-3 text-sm leading-relaxed text-neblina',
  formulario: 'mt-7 flex flex-col gap-6',
  dupla: 'grid grid-cols-2 gap-5',
  grupo: 'flex min-w-0 flex-col',
  rotulo:
    'text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-neblina',
  entrada: campo,
  // O dropdown segue o desenho dos outros campos; a lista aberta fica escura.
  escolha: `${campo} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%232ff0de' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E")] bg-[length:1rem] bg-[position:right_center] bg-no-repeat pr-7 [&>option]:bg-abismo [&>option]:text-espuma`,
  erro: 'pt-2 text-xs text-[#ffb3a3]',
  falha:
    'rounded-xl border border-[#ff8f7a]/40 bg-[#ff8f7a]/10 px-4 py-3 text-sm text-[#ffd2c8]',
  acao: 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-onda px-7 text-sm font-semibold text-abismo transition-[scale,background-color,box-shadow] duration-300 hover:scale-[1.02] hover:bg-espuma hover:shadow-[0_0_40px_rgb(47_240_222/0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma disabled:cursor-progress disabled:hover:scale-100 motion-safe:disabled:animate-pulse',
  voltar:
    'cursor-pointer self-center rounded-sm text-xs font-medium text-neblina underline decoration-onda/40 underline-offset-4 transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  diretor:
    'mt-7 border-t border-espuma/10 pt-5 text-center text-xs text-neblina',
  diretorLink:
    'rounded-sm font-semibold text-espuma underline decoration-onda/40 underline-offset-4 transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
}
