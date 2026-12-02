import { cva } from 'class-variance-authority'

export const chatFlutuanteStyles = {
  // Botão redondo no canto: uma gota com a onda dentro.
  botao:
    'chama-vibra fixed right-5 bottom-5 z-50 grid size-16 place-items-center rounded-full bg-onda text-abismo shadow-[0_10px_40px_rgb(47_240_222/0.45)] transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma active:scale-95 sm:right-8 sm:bottom-8',
  icone: 'size-8',
  pulso:
    'absolute inset-0 rounded-full bg-onda/40 motion-safe:animate-ping [animation-duration:2.6s]',
  janela: cva(
    'fixed right-3 bottom-24 z-50 flex max-h-[min(38rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-[1.5rem] border border-onda/30 bg-profundo/75 shadow-[0_24px_80px_rgb(2_8_18/0.7)] backdrop-blur-xl transition-[opacity,scale,translate] duration-300 ease-out sm:right-8 sm:bottom-28',
    {
      variants: {
        aberto: {
          true: 'pointer-events-auto scale-100 opacity-100',
          false: 'pointer-events-none translate-y-4 scale-95 opacity-0',
        },
      },
    },
  ),
  topo: 'flex items-center gap-3 border-b border-espuma/10 px-5 py-4',
  avatar:
    'grid size-10 shrink-0 place-items-center rounded-full bg-onda font-display text-lg font-black text-abismo',
  identidade: 'flex min-w-0 flex-1 flex-col',
  nome: 'font-display text-lg font-extrabold uppercase leading-none text-espuma [font-stretch:110%]',
  status: 'flex items-center gap-1.5 text-xs text-neblina',
  statusPonto: 'size-2 rounded-full bg-onda',
  fechar:
    'grid size-9 place-items-center rounded-full text-neblina transition-colors hover:bg-espuma/10 hover:text-espuma focus-visible:outline-2 focus-visible:outline-onda',
  mensagens: 'flex flex-1 flex-col gap-2.5 overflow-y-auto px-4 py-5',
  mensagem: cva(
    'max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[0.92rem] leading-relaxed',
    {
      variants: {
        autor: {
          bot: 'self-start rounded-tl-sm bg-mar/70 text-espuma',
          voce: 'self-end rounded-tr-sm bg-onda text-abismo',
          aviso: 'self-center bg-transparent text-center text-xs text-neblina',
        },
      },
    },
  ),
  digitando:
    'flex items-center gap-2 self-start rounded-2xl rounded-tl-sm bg-mar/50 px-4 py-2.5 text-sm text-neblina',
  pontos: 'flex gap-1',
  ponto: 'size-1.5 rounded-full bg-onda motion-safe:animate-bounce',
  entrada: 'flex gap-2 border-t border-espuma/10 p-3',
  campo:
    'min-w-0 flex-1 rounded-full border border-espuma/20 bg-abismo/60 px-4 py-2.5 text-sm text-espuma outline-none placeholder:text-neblina/50 focus:border-onda',
  enviar:
    'shrink-0 rounded-full bg-onda px-4 text-sm font-semibold text-abismo transition-transform hover:scale-105 disabled:opacity-50',
  assinatura:
    'border-t border-espuma/5 py-2 text-center text-[0.7rem] uppercase tracking-[0.18em] text-neblina/70 hover:text-onda',
}
