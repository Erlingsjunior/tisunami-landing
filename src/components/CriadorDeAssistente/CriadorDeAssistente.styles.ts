import { cva } from 'class-variance-authority'

export const criadorDeAssistenteStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-36',
  luz: 'luz-submersa pointer-events-none absolute inset-0',
  miolo: 'relative mx-auto flex w-full max-w-[90rem] flex-col gap-12',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  apresentacao: 'flex items-center gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  // Ficha à esquerda, painel de confiança à direita (embaixo no celular).
  fichaComPainel:
    'grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-14',
  // Coluna da ficha: título, texto, campos e botão; o painel estica ao lado
  // (o topo dele alinha com o selo, a base com o botão).
  colunaFicha: 'flex flex-col gap-12',
  // Formulário inicial: as mesmas linhas d'água do contato.
  formulario: 'grid gap-10',
  enviarFicha: 'flex',
  // Retorno de cada campo: o lugar já tem altura, para nada pular.
  retornoLugar: 'mt-2 block min-h-6',
  retorno: cva(
    'inline-flex items-center gap-1.5 text-sm motion-safe:animate-[retorno-surge_0.35s_cubic-bezier(0.34,1.56,0.64,1)_both]',
    {
      variants: {
        estado: {
          ok: 'text-onda [text-shadow:0_0_12px_rgb(47_240_222/0.45)]',
          confira: 'text-[#ffd59e]',
        },
      },
    },
  ),
  retornoIcone: 'size-4',
  // Prévia do assistente no alto do painel: o nome entra conforme a pessoa digita.
  previa:
    'flex flex-col gap-3 rounded-2xl border border-espuma/10 bg-abismo/60 p-4',
  previaTopo: 'flex items-center gap-3',
  previaAvatar:
    'grid size-9 shrink-0 place-items-center rounded-full bg-onda/15 text-onda shadow-[0_0_16px_rgb(47_240_222/0.35)]',
  previaIcone: 'size-4',
  previaNome: 'min-w-0 truncate text-sm font-semibold text-espuma',
  previaTroca:
    'inline-block text-onda motion-safe:animate-[retorno-surge_0.35s_ease-out_both]',
  previaBalao:
    'self-start rounded-2xl rounded-tl-md bg-onda/10 px-4 py-2.5 text-sm leading-relaxed text-espuma',
  dupla: 'grid gap-10 sm:grid-cols-2',
  campo: 'flex min-w-0 flex-col',
  rotulo: 'text-xs font-medium uppercase tracking-[0.22em] text-neblina',
  linhaDagua:
    "relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-onda after:shadow-[0_0_14px_rgb(47_240_222/0.8)] after:transition-transform after:duration-500 after:ease-out after:content-[''] focus-within:after:scale-x-100",
  entrada:
    'block w-full rounded-none border-0 border-b border-espuma/20 bg-transparent px-0 pt-4 pb-5 text-xl text-espuma outline-none transition-colors duration-300 placeholder:text-neblina/35 hover:border-espuma/45 sm:text-2xl',
  areaTexto: 'min-h-28 resize-none leading-relaxed',
  acao: 'inline-flex min-h-14 items-center justify-center gap-3 self-start rounded-full bg-onda px-9 text-lg font-semibold text-abismo transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espuma active:scale-[0.98] disabled:cursor-progress disabled:opacity-60 disabled:hover:scale-100 max-sm:w-full',
  acaoSecundaria:
    'inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-espuma/25 px-6 text-sm font-semibold text-espuma transition-colors duration-300 hover:border-onda hover:text-onda focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-onda',
  erro: 'text-sm text-[#ffb3a3]',
  // Conversa: Dave à esquerda; test-drive aparece à direita quando o bot fica pronto.
  area: 'grid gap-8 lg:grid-cols-2',
  janela:
    'flex min-h-[32rem] flex-col overflow-hidden rounded-[1.75rem] border border-espuma/15 bg-profundo/70 backdrop-blur-sm',
  janelaTopo:
    'flex items-center justify-between gap-4 border-b border-espuma/10 px-6 py-4',
  janelaTitulo:
    'font-display text-lg font-extrabold uppercase tracking-tight text-espuma [font-stretch:110%]',
  janelaDica: 'text-xs text-neblina',
  progresso: 'h-1 w-full bg-espuma/10',
  progressoBarra:
    'h-full bg-onda shadow-[0_0_12px_rgb(47_240_222/0.8)] transition-[width] duration-700 ease-out',
  mensagens:
    'flex max-h-[34rem] flex-1 flex-col gap-3 overflow-y-auto px-5 py-6',
  mensagem: cva(
    'max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-[0.95rem] leading-relaxed',
    {
      variants: {
        autor: {
          dave: 'self-start rounded-tl-sm bg-mar/70 text-espuma',
          bot: 'self-start rounded-tl-sm bg-corrente/45 text-espuma',
          voce: 'self-end rounded-tr-sm bg-onda text-abismo',
          sistema:
            'self-center bg-transparent text-center text-xs uppercase tracking-[0.2em] text-neblina',
        },
      },
    },
  ),
  pensando: 'self-start animate-pulse px-2 text-sm text-neblina',
  // Reação (like) do Dave/bot na mensagem da pessoa, como no WhatsApp.
  comReacao: 'relative mb-3',
  reacao:
    'absolute -bottom-3.5 left-2 select-none rounded-full border border-espuma/20 bg-profundo px-1.5 text-sm leading-6 shadow-[0_2px_8px_rgb(0_0_0/0.35)] motion-safe:animate-[reacao-entra_.35s_ease-out]',
  // Respostas prontas: tocar envia como se a pessoa tivesse digitado.
  atalhos: 'flex flex-wrap gap-2 px-5 pb-4',
  atalho:
    'rounded-full border border-onda/40 bg-onda/10 px-4 py-2 text-sm text-espuma transition-colors duration-200 hover:bg-onda hover:text-abismo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda disabled:opacity-50',
  // Opção dentro da frase ([[marcar um horário]]): um trecho tocável.
  opcao:
    'cursor-pointer rounded font-semibold text-onda underline decoration-onda/60 decoration-2 underline-offset-4 transition-colors hover:text-espuma disabled:cursor-default disabled:no-underline',
  entradaConversa: 'flex gap-3 border-t border-espuma/10 p-4',
  entradaTexto:
    'min-w-0 flex-1 rounded-full border border-espuma/20 bg-abismo/60 px-5 py-3 text-base text-espuma outline-none placeholder:text-neblina/50 focus:border-onda',
  enviar:
    'shrink-0 rounded-full bg-onda px-5 text-sm font-semibold text-abismo transition-transform hover:scale-[1.04] disabled:opacity-50 disabled:hover:scale-100',
  // Caixa da planilha (catálogo) e cartões de etapa.
  cartao:
    'flex flex-col gap-4 rounded-[1.75rem] border border-onda/30 bg-corrente/10 p-6',
  cartaoTitulo:
    'font-display text-xl font-extrabold uppercase text-espuma [font-stretch:110%]',
  cartaoTexto: 'text-sm leading-relaxed text-neblina',
  linhaAcoes: 'flex flex-wrap items-center gap-3',
  seletor:
    'rounded-full border border-espuma/20 bg-abismo px-4 py-2.5 text-sm text-espuma outline-none focus:border-onda',
  arquivo: 'sr-only',
  aviso:
    'rounded-xl border border-onda/30 bg-onda/10 px-4 py-3 text-sm text-espuma',
}
