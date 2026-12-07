import { cva } from 'class-variance-authority'

export const produtoPlanosStyles = {
  raiz: 'relative overflow-hidden bg-abismo px-5 py-24 sm:px-10 sm:py-32',
  luz: 'luz-submersa pointer-events-none absolute inset-0 opacity-70',
  miolo: 'relative mx-auto flex w-full min-w-0 max-w-[90rem] flex-col gap-12',
  cabecalho: 'flex max-w-3xl flex-col gap-4',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  // As abas das duas famílias (BotAí e Boraí), centradas.
  abas: 'flex justify-center',
  painel: 'flex min-w-0 flex-col gap-8 outline-none',
  // Convite cheio (nada vazio): vidro com a borda da onda.
  faixa:
    'rounded-[1.5rem] border border-onda/40 bg-corrente/25 px-6 py-5 text-base leading-relaxed text-espuma shadow-[0_0_32px_rgb(47_240_222/0.12)] sm:text-lg',
  faixaTitulo: 'font-semibold text-onda',
  // Celular: fila que desliza com snap (o próximo cartão aparece na borda).
  // Da tela média para cima: cartões que crescem para encher a linha, então a
  // última linha nunca fica com buraco (2 cartões dividem a linha; 1 ocupa
  // a linha inteira), qualquer que seja o número de pacotes.
  grade:
    'max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:px-[9vw] max-md:pb-2 max-md:[scrollbar-width:none] md:flex md:flex-wrap md:gap-6',
  plano: cva(
    'cartao-vivo group/plano flex min-w-0 flex-col gap-5 rounded-[1.75rem] border p-7 max-md:w-[82vw] max-md:shrink-0 max-md:snap-center md:grow md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] lg:p-8',
    {
      variants: {
        destaque: {
          true: 'border-onda bg-corrente/20 shadow-[0_0_40px_rgb(47_240_222/0.15)]',
          false: 'border-espuma/12 bg-profundo/60',
        },
        // Família com muitos pacotes: 4 por linha na tela bem larga.
        quatro: {
          true: 'xl:basis-[calc((100%-4.5rem)/4)]',
          false: '',
        },
      },
    },
  ),
  topo: 'flex flex-col gap-2',
  nome: 'font-display text-2xl font-extrabold uppercase leading-tight text-espuma [font-stretch:110%] text-balance',
  paraQuem: 'text-[0.9375rem] leading-snug text-neblina',
  valor: 'flex flex-col gap-1',
  prefixo: 'text-sm font-semibold text-onda',
  linhaPreco: 'flex flex-wrap items-baseline gap-x-2',
  preco:
    'font-display text-5xl font-black text-espuma [font-stretch:108%] lg:text-[clamp(2.75rem,3.6vw,3.75rem)]',
  periodo: 'text-sm text-neblina lg:text-base',
  fora: 'text-sm text-neblina',
  foraValor: 'line-through decoration-onda/70',
  // A comissão do pacote Boraí: selo na cor da onda e a regra embaixo.
  comissao: 'flex flex-col gap-1.5',
  realce:
    'self-start rounded-full border border-onda/40 bg-onda/10 px-4 py-1.5 text-sm font-semibold text-onda',
  comissaoNota: 'text-sm leading-snug text-neblina',
  itens:
    'flex flex-1 list-none flex-col gap-3 p-0 text-[0.9375rem] leading-relaxed text-neblina lg:text-base',
  item: "relative pl-6 before:absolute before:left-0 before:top-[0.55em] before:size-2 before:rounded-full before:bg-onda before:content-['']",
  // Altura fixa: o cartão não pula quando o botão aparece.
  acao: 'relative h-14',
  // A dica no lugar do botão (some quando ele aparece).
  dica: 'absolute inset-0 flex items-center gap-2 text-sm font-semibold text-onda/80 transition-[opacity,translate] duration-500 group-hover/plano:translate-y-2 group-hover/plano:opacity-0 group-focus-within/plano:opacity-0 max-md:group-data-[centro=true]/plano:opacity-0 md:pointer-coarse:opacity-0',
  dicaSeta:
    'size-4 transition-transform duration-500 group-hover/plano:translate-x-1 motion-safe:animate-pulse',
  // O botão: escondido em repouso; aparece no hover, no foco do teclado, no
  // cartão do centro (celular) e sempre em telas de toque largas.
  // (O botão enche de baixo para cima: recorte que abre.)
  botao:
    'absolute inset-0 flex translate-y-3 items-center opacity-0 pointer-events-none [clip-path:inset(100%_0_0_0_round_999px)] transition-[opacity,translate,clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover/plano:translate-y-0 group-hover/plano:opacity-100 group-hover/plano:pointer-events-auto group-hover/plano:[clip-path:inset(0_0_0_0_round_999px)] group-focus-within/plano:translate-y-0 group-focus-within/plano:opacity-100 group-focus-within/plano:pointer-events-auto group-focus-within/plano:[clip-path:inset(0_0_0_0_round_999px)] max-md:group-data-[centro=true]/plano:translate-y-0 max-md:group-data-[centro=true]/plano:opacity-100 max-md:group-data-[centro=true]/plano:pointer-events-auto max-md:group-data-[centro=true]/plano:[clip-path:inset(0_0_0_0_round_999px)] md:pointer-coarse:translate-y-0 md:pointer-coarse:opacity-100 md:pointer-coarse:pointer-events-auto md:pointer-coarse:[clip-path:inset(0_0_0_0_round_999px)]',
  pontos: 'flex flex-wrap items-center justify-center gap-2 md:hidden',
  ponto: cva(
    'h-2.5 rounded-full transition-[width,background-color,box-shadow] duration-500',
    {
      variants: {
        ativo: {
          true: 'w-9 bg-[linear-gradient(90deg,#0f6f86,#2ff0de,#0f6f86)] bg-[length:200%_100%] shadow-[0_0_12px_rgb(47_240_222/0.6)] motion-safe:animate-[faixa-agua_2.4s_linear_infinite]',
          false: 'w-2.5 bg-espuma/25',
        },
      },
    },
  ),
  nota: 'text-sm text-neblina',
}
