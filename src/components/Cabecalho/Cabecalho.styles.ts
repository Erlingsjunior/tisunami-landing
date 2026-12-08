export const cabecalhoStyles = {
  // O degradê mantém a marca legível quando o conteúdo passa por baixo.
  raiz: 'pointer-events-none fixed inset-x-0 top-0 z-40 bg-[linear-gradient(180deg,rgb(2_8_18/0.96)_0%,rgb(2_8_18/0.78)_50%,transparent_100%)] pb-6',
  miolo:
    'mx-auto flex w-full max-w-[90rem] items-center justify-between gap-2 px-4 py-5 sm:px-10 sm:py-7',
  marca:
    'pointer-events-auto rounded-sm font-display text-lg font-extrabold tracking-tight text-espuma [font-stretch:110%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:text-2xl',
  sigla: 'text-onda',
  lado: 'flex items-center gap-1 sm:gap-3',
  // Seletor de idioma: siglas discretas, a atual acesa.
  idiomas: 'pointer-events-auto flex items-center sm:ml-6 sm:gap-0.5',
  idioma:
    'rounded-full px-1 py-1.5 text-[0.6875rem] font-semibold tracking-[0.14em] sm:px-2 text-neblina transition-colors duration-300 hover:text-espuma focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda aria-[current=page]:text-onda sm:text-xs',
  seloBotao:
    'pointer-events-auto cursor-pointer transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  // Falar com uma pessoa: discreto, contorno fino; no celular vira só o ícone.
  pessoa:
    'pointer-events-auto inline-flex items-center gap-2 rounded-full border border-espuma/20 bg-abismo/40 p-2 text-xs font-semibold text-espuma backdrop-blur-md transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda sm:px-4 sm:text-sm',
  pessoaIcone: 'size-4 shrink-0 text-onda',
  pessoaRotulo: 'max-sm:sr-only',
  acao: 'pointer-events-auto rounded-full bg-onda px-3.5 py-2 text-xs sm:px-5 font-semibold text-abismo transition-transform duration-300 hover:scale-[1.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma sm:text-sm',
  produto:
    'pointer-events-auto rounded-full border border-espuma/50 bg-espuma/15 px-2.5 py-1.5 text-[0.6875rem] font-semibold sm:px-4 sm:py-2 sm:text-xs tracking-wide text-espuma backdrop-blur-md transition-colors hover:bg-espuma/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espuma',
  // Entrar (área do time): contorno de vidro; no celular vira só o ícone.
  entrar:
    'pointer-events-auto inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-espuma/50 bg-espuma/15 p-2 text-xs font-semibold tracking-wide text-espuma backdrop-blur-md transition-colors hover:bg-espuma/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espuma sm:px-4 sm:py-2',
  entrarIcone: 'size-4 shrink-0',
  entrarRotulo: 'max-sm:sr-only',
  selo: 'max-sm:hidden rounded-full border border-espuma/20 bg-abismo/40 px-4 py-2 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-espuma backdrop-blur-md sm:text-xs',
}
