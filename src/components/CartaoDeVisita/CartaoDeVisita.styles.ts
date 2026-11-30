import { cva } from 'class-variance-authority'

// O que as duas faces têm em comum: o corpo do cartão.
const face =
  'absolute inset-0 overflow-hidden rounded-[1.4rem] border border-onda/25 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9),0_0_70px_-24px_rgb(47_240_222/0.4)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [container-type:size]'

const botao =
  'inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-[0.8125rem] font-semibold transition-[scale,background-color,color,border-color,box-shadow] duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma sm:w-auto sm:px-6 sm:text-sm'

export const cartaoDeVisitaStyles = {
  raiz: 'relative flex w-full justify-center',
  // De pé no celular, deitado a partir do tablet: o cartão sempre cabe inteiro
  // na tela. A perspectiva é o que dá profundidade ao giro.
  palco:
    'relative aspect-[5/8] w-[min(86vw,21.5rem,calc((100dvh-11rem)*0.625))] transition-[scale,opacity] duration-500 [perspective:1700px] data-[saindo=true]:scale-[1.08] data-[saindo=true]:opacity-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-12 motion-safe:duration-1000 sm:aspect-[8/5] sm:w-[min(88vw,46rem,calc((100dvh-15rem)*1.6))]',
  // Boia devagar, como algo solto na água.
  boia: 'size-full [transform-style:preserve-3d] motion-safe:animate-[cartao-boia_7s_ease-in-out_infinite]',
  // Inclina seguindo o ponteiro (o hook escreve as variáveis a cada quadro).
  inclina:
    'size-full [transform-style:preserve-3d] [transform:rotateX(calc(var(--inclina-x,0)*1deg))_rotateY(calc(var(--inclina-y,0)*1deg))]',
  // O giro em si: meia-volta com um leve excesso no fim, como cartão de verdade.
  giro: 'relative size-full transition-transform duration-[950ms] ease-[cubic-bezier(0.3,1.35,0.45,1)] [transform-style:preserve-3d] data-[virado=true]:[transform:rotateY(180deg)] motion-reduce:transition-none',

  frente: `${face} group grid cursor-pointer place-items-center bg-[radial-gradient(120%_90%_at_72%_0%,#0b3a52_0%,#061a2b_38%,#020812_78%)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda`,
  verso: `${face} flex flex-col justify-between gap-[3cqh] bg-[radial-gradient(120%_90%_at_18%_0%,#0a3040_0%,#051a28_40%,#020812_80%)] p-[7cqw] [transform:rotateY(180deg)] sm:p-[5.2cqw]`,

  // Reflexo que anda pela superfície conforme o cartão inclina.
  brilho:
    'pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--brilho-x,72%)_var(--brilho-y,8%),rgb(234_246_247/0.15),transparent_52%)]',
  corrente: 'pointer-events-none absolute inset-x-0 bottom-0 h-[34%]',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-full', {
    variants: {
      camada: {
        frente: 'top-0 opacity-40 [--passo:420px] [--tempo:9s]',
        fundo: 'top-[18%] opacity-20 [--passo:760px] [--tempo:21s]',
      },
    },
  }),

  selo: 'absolute top-[6cqw] right-[6cqw] rounded-full border border-espuma/20 bg-abismo/40 px-3 py-1.5 text-[0.625rem] font-medium uppercase tracking-[0.22em] text-espuma/85 sm:top-[4cqw] sm:right-[4cqw]',
  marca:
    'relative h-auto w-[84%] drop-shadow-[0_0_28px_rgb(47_240_222/0.22)] sm:w-[56%]',
  dica: 'absolute inset-x-0 bottom-[5cqh] flex items-center justify-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.24em] text-neblina transition-colors duration-300 group-hover:text-onda sm:bottom-[7cqh]',
  dicaIcone:
    'size-4 transition-[rotate] duration-700 motion-safe:group-hover:rotate-180',

  // Verso: quem é, como falar, o código para levar o cartão e as duas saídas.
  topo: 'grid gap-[3cqh] sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-[5cqw]',
  identidade:
    'flex min-w-0 flex-col gap-[1.6cqh] pr-10 sm:gap-[2.4cqh] sm:pr-0',
  cargo:
    'text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-onda sm:text-xs',
  nome: 'text-balance font-display text-[clamp(1.5rem,12cqw,2.75rem)] font-black uppercase leading-[0.9] text-espuma [font-stretch:112%] sm:text-[clamp(1.75rem,6.8cqw,3.25rem)]',
  empresa: 'text-[0.8125rem] leading-snug text-neblina sm:text-sm',
  empresaNome: 'font-semibold text-espuma',
  contatos: 'flex list-none flex-col gap-[1.5cqh] p-0 sm:gap-[2.2cqh]',
  contato: 'flex items-center gap-3 text-[0.8125rem] text-espuma sm:text-sm',
  contatoIcone: 'size-[1.125rem] shrink-0 text-onda',
  contatoLink:
    'rounded-sm underline decoration-onda/40 underline-offset-4 transition-colors duration-300 hover:text-onda hover:decoration-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  codigo: 'flex items-center gap-4 sm:flex-col sm:items-end sm:gap-[2.4cqh]',
  codigoMoldura:
    'w-[27cqw] shrink-0 rounded-xl bg-espuma p-[2.2cqw] shadow-[0_0_34px_-8px_rgb(47_240_222/0.55)] sm:w-[21cqw] sm:p-[1.4cqw]',
  codigoImagem: 'block size-full',
  codigoLegenda:
    'max-w-[11rem] text-[0.625rem] font-medium uppercase leading-relaxed tracking-[0.2em] text-neblina sm:max-w-[21cqw] sm:text-right',

  acoes: 'flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3',
  salvar: `${botao} border border-espuma/25 text-espuma hover:border-onda hover:text-onda`,
  entrar: `${botao} group/entrar bg-onda text-abismo hover:bg-espuma hover:shadow-[0_0_40px_rgb(47_240_222/0.55)]`,
  botaoIcone: 'size-4 shrink-0',
  entrarSeta:
    'size-4 shrink-0 transition-[translate] duration-300 motion-safe:group-hover/entrar:translate-x-1',
  voltar:
    'absolute top-[5cqw] right-[5cqw] grid size-10 cursor-pointer place-items-center rounded-full border border-espuma/20 text-neblina transition-[color,border-color,rotate] duration-500 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda motion-safe:hover:-rotate-180 sm:top-[3.4cqw] sm:right-[3.4cqw]',
  voltarIcone: 'size-4',

  // A saída: a água sobe do pé da tela, cobre tudo e a página troca por baixo.
  onda: 'pointer-events-none fixed inset-0 z-50 translate-y-[125%] bg-abismo transition-[translate] duration-[850ms] ease-[cubic-bezier(0.7,0,0.2,1)] data-[saindo=true]:translate-y-0',
  ondaCrista:
    'absolute inset-x-0 bottom-[calc(100%-1px)] h-[16vh] w-full text-abismo drop-shadow-[0_-6px_18px_rgb(47_240_222/0.55)]',
}
