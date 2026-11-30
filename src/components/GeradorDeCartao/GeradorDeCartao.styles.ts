export const geradorDeCartaoStyles = {
  // O painel boia sobre o mar com o mesmo corpo do cartão.
  raiz: 'w-[min(92vw,27rem)] rounded-[1.4rem] border border-onda/25 bg-[radial-gradient(120%_90%_at_18%_0%,rgb(10_48_64/0.92)_0%,rgb(5_26_40/0.94)_40%,rgb(2_8_18/0.96)_80%)] p-7 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9),0_0_70px_-24px_rgb(47_240_222/0.4)] backdrop-blur-md motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-8 motion-safe:duration-700 sm:p-9',
  carregando:
    'py-10 text-center text-sm text-neblina motion-safe:animate-pulse',
  selo: 'text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-onda',
  titulo:
    'mt-3 text-balance font-display text-3xl font-black uppercase leading-[0.95] text-espuma [font-stretch:112%]',
  descricao: 'mt-3 text-sm leading-relaxed text-neblina',
  // O código entra em caixas, uma por caractere. Com erro, a fileira treme de leve na cor.
  caixas:
    'mt-8 grid min-w-0 auto-cols-fr grid-flow-col gap-2 border-0 p-0 sm:gap-3',
  caixa:
    'aspect-[4/5] w-full min-w-0 rounded-xl border border-espuma/20 bg-abismo/50 text-center font-display text-2xl font-black uppercase text-espuma caret-onda outline-none transition-[border-color,box-shadow,background-color] duration-300 hover:border-espuma/45 focus:border-onda focus:bg-onda/[0.08] focus:shadow-[0_0_24px_-4px_rgb(47_240_222/0.7)] disabled:opacity-60 aria-invalid:border-[#ff8f7a] sm:text-3xl',
  aviso: 'mt-5 min-h-5 text-center text-sm text-neblina',
  erro: 'mt-5 min-h-5 text-center text-sm text-[#ffb3a3]',
  voltar:
    'mx-auto mt-4 block cursor-pointer rounded-sm text-xs font-medium text-neblina underline decoration-onda/40 underline-offset-4 transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  diretor:
    'mt-7 border-t border-espuma/10 pt-5 text-center text-xs text-neblina',
  diretorLink:
    'rounded-sm font-semibold text-espuma underline decoration-onda/40 underline-offset-4 transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
}
