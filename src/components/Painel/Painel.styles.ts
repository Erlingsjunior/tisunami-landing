import { cva } from 'class-variance-authority'

const campo =
  'block w-full rounded-none border-0 border-b border-espuma/20 bg-transparent px-0 pt-2 pb-3 text-lg text-espuma outline-none transition-colors duration-300 placeholder:text-neblina/35 hover:border-espuma/45 focus:border-onda aria-invalid:border-[#ff8f7a]'

export const painelStyles = {
  // O painel boia sobre o mar com o mesmo corpo do cartão; por dentro ele abre
  // em duas colunas quando há espaço.
  raiz: cva(
    'rounded-[1.4rem] border border-onda/25 bg-[radial-gradient(120%_90%_at_18%_0%,rgb(10_48_64/0.92)_0%,rgb(5_26_40/0.94)_40%,rgb(2_8_18/0.96)_80%)] p-7 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9),0_0_70px_-24px_rgb(47_240_222/0.4)] backdrop-blur-md motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-8 motion-safe:duration-700 sm:p-9',
    {
      variants: {
        largo: {
          true: 'w-[min(94vw,62rem)]',
          false: 'w-[min(92vw,27rem)]',
        },
      },
    },
  ),
  carregando:
    'py-10 text-center text-sm text-neblina motion-safe:animate-pulse',
  selo: 'text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-onda',
  titulo:
    'mt-3 text-balance font-display text-3xl font-black uppercase leading-[0.95] text-espuma [font-stretch:112%]',
  subtitulo:
    'font-display text-xl font-black uppercase leading-none text-espuma [font-stretch:112%]',
  descricao: 'mt-3 text-sm leading-relaxed text-neblina',
  formulario: 'mt-7 flex flex-col gap-6',
  grupo: 'flex min-w-0 flex-col',
  dupla: 'grid gap-6 sm:grid-cols-2',
  rotulo:
    'text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-neblina',
  entrada: campo,
  erro: 'pt-2 text-xs text-[#ffb3a3]',
  falha:
    'rounded-xl border border-[#ff8f7a]/40 bg-[#ff8f7a]/10 px-4 py-3 text-sm text-[#ffd2c8]',
  acao: 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-onda px-7 text-sm font-semibold text-abismo transition-[scale,background-color,box-shadow] duration-300 hover:scale-[1.02] hover:bg-espuma hover:shadow-[0_0_40px_rgb(47_240_222/0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma disabled:cursor-progress disabled:hover:scale-100 motion-safe:disabled:animate-pulse',
  colunas: 'mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]',
  // O código recém-criado aparece grande, pronto para ser passado à pessoa.
  pronto:
    'flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl border border-onda/40 bg-onda/10 px-4 py-3 text-sm text-espuma',
  prontoCodigo:
    'select-text font-mono text-2xl font-bold tracking-[0.3em] text-onda',
  lista: 'mt-5 flex list-none flex-col p-0',
  pessoa:
    'flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-espuma/10 py-4 first:border-t-0',
  pessoaCodigo:
    'select-text rounded-md border border-onda/35 bg-onda/[0.08] px-2.5 py-1 font-mono text-sm font-bold tracking-[0.18em] text-onda',
  pessoaDados: 'min-w-0 flex-1',
  pessoaNome: 'truncate text-base font-semibold text-espuma',
  pessoaCargo: 'truncate text-xs text-neblina',
  pessoaAcoes: 'flex items-center gap-4',
  link: 'rounded-sm text-xs font-medium text-espuma underline decoration-onda/40 underline-offset-4 transition-colors duration-300 hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  remover: cva(
    'cursor-pointer rounded-sm text-xs font-medium underline underline-offset-4 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
    {
      variants: {
        confirmando: {
          true: 'text-[#ffb3a3] decoration-[#ff8f7a]',
          false: 'text-neblina decoration-espuma/25 hover:text-[#ffb3a3]',
        },
      },
    },
  ),
  vazio: 'mt-5 text-sm text-neblina',
}
