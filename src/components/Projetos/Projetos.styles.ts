import { cva } from 'class-variance-authority'

const tema = { onda: '', arte: '', laranja: '', borai: '', qiao: '' }

export const projetosStyles = {
  raiz: 'relative bg-abismo pt-24 sm:pt-36',
  cabecalho:
    'mx-auto flex w-full max-w-[90rem] flex-col gap-4 px-5 pb-12 sm:px-10 sm:pb-16',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'max-w-xl text-base leading-relaxed text-neblina sm:text-lg',
  // Tela dividida (3 a 5): lado a lado no desktop, um painel sobre o outro no celular.
  divisao:
    'relative flex flex-col lg:h-[max(44rem,min(88dvh,56rem))] lg:flex-row',
  // O painel aberto cresce e empurra os vizinhos, como água mudando de leito.
  painel: cva(
    'group relative flex min-h-[max(74dvh,40rem)] flex-1 basis-0 flex-col justify-end overflow-hidden p-7 [container-type:inline-size] transition-[flex-grow,padding] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-12 lg:min-h-0 lg:min-w-0 lg:p-6 lg:[container-type:size] lg:data-[aberto=true]:grow-[3.8] lg:data-[aberto=true]:p-10 xl:data-[aberto=true]:p-12',
    {
      variants: {
        tema: {
          onda: 'bg-abismo text-espuma',
          arte: 'bg-profundo text-espuma',
          laranja: 'bg-[#f4501c] text-abismo',
          // Boraí: foto quente de viagem no alto e o areia do app embaixo, com o Azul Maré e o dourado de acento.
          // Texto mais longo: no celular o painel ganha altura para o leque não cobrir o nome.
          borai: 'bg-[#EFEDE6] text-[#16191C] max-lg:min-h-[max(90dvh,52rem)]',
          // QIAO: o céu vermelho em cima e o chão em vermelho escuro embaixo, onde mora o texto.
          // No celular o texto começa sempre abaixo da ponte, seja qual for o tamanho dele.
          qiao: 'bg-[#ad0b15] text-[#fff8ec] max-lg:flex-none max-lg:pt-[21rem]',
        },
      },
    },
  ),
  // Fundo de cada mundo.
  mar: 'fundo-mar absolute inset-0',
  corrente:
    'pointer-events-none absolute inset-x-0 bottom-0 h-[46%] opacity-60',
  fio: cva('linhas-de-corrente absolute inset-x-0 h-full', {
    variants: {
      camada: {
        frente: 'top-[18%] opacity-50 [--passo:640px] [--tempo:12s]',
        fundo: '-top-[14%] opacity-20 [--passo:1100px] [--tempo:23s]',
      },
    },
  }),
  imagem:
    'absolute inset-0 size-full object-cover transition-[scale] duration-[1200ms] ease-out lg:scale-[1.08] lg:group-data-[aberto=true]:scale-100',
  // Aberta, fica mais larga que o painel: a ponte vai para a direita e não cobre o nome em telas baixas.
  // A cena começa no topo e termina no chão; o resto do painel segue na mesma cor.
  cenaNoAlto:
    'absolute left-0 top-0 h-[19rem] w-full max-w-none object-cover object-top lg:h-[min(40%,22rem)] lg:group-data-[aberto=true]:w-[152%]',
  veu: cva('absolute inset-0', {
    variants: {
      tema: {
        onda: 'bg-[linear-gradient(0deg,rgb(2_8_18/0.92)_0%,rgb(2_8_18/0.35)_55%,transparent_100%)]',
        arte: 'bg-[linear-gradient(0deg,rgb(2_8_18/0.95)_0%,rgb(2_8_18/0.55)_42%,rgb(2_8_18/0.1)_100%)]',
        laranja:
          'bg-[radial-gradient(80%_55%_at_80%_0%,rgb(255_236_220/0.38),transparent_70%),linear-gradient(0deg,rgb(214_58_12/0.9)_0%,transparent_52%)]',
        // A foto do pôr do sol fica no alto (atrás dos celulares) e se desfaz no areia, onde mora o texto.
        // Boraí: areia limpo, como o site dele (a foto mora no palco, num cartão).
        borai: 'bg-[#EFEDE6]',
        qiao: 'bg-[linear-gradient(0deg,rgb(140_8_16/0.9)_0%,transparent_45%)]',
      },
    },
  }),
  // Painel fechado fica na penumbra; o aberto recebe a luz.
  penumbra:
    'pointer-events-none absolute inset-0 bg-abismo/45 opacity-0 transition-opacity duration-700 lg:opacity-100 lg:group-data-[aberto=true]:opacity-0',
  // Cenário no alto do painel (balões ou celulares).
  cenario: 'pointer-events-none absolute inset-0 overflow-hidden',
  // No celular a conversa entra no fluxo, acima do nome; no desktop flutua no alto do painel.
  cenarioConversa:
    'pointer-events-none relative mt-20 mb-10 lg:absolute lg:inset-0 lg:m-0 lg:overflow-hidden',
  conversa:
    'flex flex-col gap-2.5 lg:absolute lg:inset-x-10 lg:top-[4.5rem] xl:inset-x-12 xl:top-20',
  balao: cva(
    'balao-conversa max-w-[min(85%,21rem)] lg:[@media(max-height:880px)]:last:hidden rounded-[1.4rem] px-4 py-2.5 text-[0.9375rem] leading-snug shadow-[0_14px_34px_rgb(2_8_18/0.35)] sm:text-base',
    {
      variants: {
        de: {
          cliente:
            'self-end rounded-br-md border border-espuma/20 bg-espuma/10 text-espuma backdrop-blur-sm',
          assistente:
            'self-start rounded-bl-md bg-onda font-medium text-abismo',
        },
      },
    },
  ),
  reticula:
    'absolute -left-[10%] top-[6%] aspect-square w-[70%] rounded-full bg-[radial-gradient(rgb(2_8_18/0.2)_1.5px,transparent_1.9px)] [background-size:11px_11px] [mask-image:radial-gradient(closest-side,black,transparent)]',
  // O tamanho do leque segue o painel (unidades de contêiner): encolhe quando ele aperta.
  leque:
    'absolute left-1/2 top-[4.5rem] aspect-[1.2/1] h-[62cqw] -translate-x-1/2 sm:top-20 lg:top-[8%] lg:h-[min(35cqh,74cqw)]',
  // O eixo fica abaixo do aparelho: girar cada um abre o leque em arco.
  celular: cva(
    'absolute bottom-0 left-1/2 aspect-[610/1356] h-[82%] origin-[50%_135%] -translate-x-1/2 overflow-hidden rounded-[clamp(0.7rem,4cqw,1.4rem)] border-[3px] border-abismo bg-abismo shadow-[0_24px_50px_rgb(2_8_18/0.45)] transition-[rotate] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
    {
      variants: {
        lugar: {
          0: 'z-10 -rotate-[24deg] lg:-rotate-[10deg] lg:group-data-[aberto=true]:-rotate-[26deg]',
          1: 'z-20 -rotate-[12deg] lg:-rotate-[5deg] lg:group-data-[aberto=true]:-rotate-[13deg]',
          2: 'z-30 rotate-0',
          3: 'z-20 rotate-[12deg] lg:rotate-[5deg] lg:group-data-[aberto=true]:rotate-[13deg]',
          4: 'z-10 rotate-[24deg] lg:rotate-[10deg] lg:group-data-[aberto=true]:rotate-[26deg]',
        },
      },
    },
  ),
  celularMidia: 'block size-full object-cover',
  // Palco do Boraí, igual ao topo do appborai.com: foto do mar à direita, um celular
  // à esquerda por cima, avisos de reserva e um pedido de viajante flutuando.
  palco:
    'pointer-events-none absolute inset-x-7 top-[4.5rem] h-[min(78cqw,24rem)] sm:inset-x-12 sm:top-24 lg:inset-x-10 lg:top-[12%] lg:h-[30cqh] xl:inset-x-12',
  palcoFoto:
    'absolute inset-y-0 right-0 w-[80%] overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-24px_rgb(8_86_110/0.55)]',
  palcoImagem:
    'size-full object-cover transition-[scale] duration-[1200ms] ease-out lg:scale-110 lg:group-data-[aberto=true]:scale-100',
  palcoCelular:
    'absolute -bottom-[6%] left-0 z-10 aspect-[610/1356] h-[100%] overflow-hidden rounded-[clamp(0.9rem,3.2cqw,1.6rem)] border-[4px] border-[#16191C] bg-[#16191C] shadow-[0_28px_50px_-18px_rgb(22_25_28/0.6)] transition-[translate] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:translate-x-[20%] lg:group-data-[aberto=true]:translate-x-0',
  avisos:
    'absolute right-[-0.5rem] top-[8%] z-20 flex list-none flex-col items-end gap-2.5 p-0 lg:opacity-0 lg:transition-opacity lg:duration-700 lg:group-data-[aberto=true]:opacity-100 lg:group-data-[aberto=true]:delay-300',
  aviso:
    'flex items-center gap-2.5 rounded-2xl border border-[#E2DED4] bg-white/95 py-2 pr-3.5 pl-2 text-[0.8125rem] font-semibold whitespace-nowrap text-[#16191C] shadow-[0_18px_36px_-16px_rgb(8_86_110/0.5)] backdrop-blur sm:text-sm max-sm:[&:nth-child(3)]:hidden',
  avisoBola: cva(
    'grid size-8 shrink-0 place-items-center rounded-xl text-sm font-bold',
    {
      variants: {
        tipo: {
          certo: 'bg-[#E8F4EC] text-[#2E8B57]',
          sol: 'bg-[#FDF3E3] text-[#E9A23B]',
          mare: 'bg-[#E3EEF1] text-[#0A6E8C]',
        },
      },
    },
  ),
  avisoSub: 'block text-xs font-medium text-[#4F555B]',
  pedido:
    'absolute left-[27%] -bottom-[4%] z-20 max-w-[min(46%,15rem)] rounded-[1.3rem] rounded-bl-md bg-[#0A6E8C] px-4 py-2.5 text-sm leading-snug font-semibold text-white shadow-[0_18px_40px_-14px_rgb(8_86_110/0.7)] lg:opacity-0 lg:transition-opacity lg:duration-700 lg:group-data-[aberto=true]:opacity-100 lg:group-data-[aberto=true]:delay-500',
  pedidoQuem: 'block text-[0.6875rem] font-medium tracking-wide text-white/80',
  // "Já decidiu o que vai / viver hoje?": a palavra da vez no Azul Maré.
  fraseGira:
    'pt-5 font-display text-[clamp(1.75rem,7cqw,2.6rem)] leading-[1.05] font-bold tracking-[-0.02em] text-[#16191C]',
  palavraGira: 'inline-block text-[#0A6E8C]',
  // Número do painel e o tipo do produto, no alto.
  topo: 'absolute inset-x-7 top-7 flex items-baseline gap-4 sm:inset-x-12 sm:top-12 lg:inset-x-6 lg:top-10 lg:group-data-[aberto=true]:inset-x-10 xl:top-12 xl:group-data-[aberto=true]:inset-x-12',
  numero: cva(
    'font-display text-sm font-black tracking-[0.08em] [font-stretch:112%]',
    {
      variants: {
        tema: {
          onda: 'text-onda',
          arte: 'text-onda',
          laranja: 'text-abismo',
          borai: 'text-[#0A6E8C]',
          qiao: 'text-[#fff8ec]',
        },
      },
    },
  ),
  tipo: cva(
    'text-[0.6875rem] font-medium uppercase tracking-[0.24em] transition-opacity duration-500 sm:text-xs lg:whitespace-nowrap lg:opacity-0 lg:group-data-[aberto=true]:opacity-100 lg:group-data-[aberto=true]:delay-200',
    {
      variants: {
        tema: {
          onda: 'text-espuma/75',
          arte: 'text-espuma/80',
          laranja: 'text-abismo/80',
          borai:
            'rounded-full bg-[#EFEDE6]/90 px-3 py-1 font-semibold text-[#3B4147] max-sm:rounded-xl max-sm:tracking-[0.1em]',
          qiao: 'text-[#fff8ec]',
        },
      },
    },
  ),
  conteudo: 'relative flex flex-col',
  // O nome acompanha a largura do painel: pequeno quando fechado, cheio quando aberto.
  nome: cva(
    'font-display text-[clamp(2.75rem,15cqw,4.75rem)] font-black uppercase leading-[0.86] tracking-[-0.03em] [font-stretch:118%] lg:text-[clamp(1rem,13.5cqw,5.25rem)]',
    {
      variants: {
        tema: {
          onda: '',
          arte: '',
          laranja: 'text-white',
          borai: '!normal-case',
          qiao: '',
        },
      },
    },
  ),
  // Logo do produto (ex.: Boraí v2: "Bor" no Azul Maré e "aí" no dourado em degradê).
  logo: 'block h-[0.9em] w-auto max-w-full drop-shadow-[0_2px_10px_rgb(239_237_230/0.9)]',
  // Acima do nome quando o painel está fechado (estreito); ao lado quando abre.
  marca:
    'flex items-end gap-[0.2em] lg:flex-col lg:items-start lg:group-data-[aberto=true]:flex-row lg:group-data-[aberto=true]:items-end',
  simbolo:
    'block h-[1.45em] w-auto shrink-0 lg:h-[2.6em] lg:group-data-[aberto=true]:h-[1.45em]',
  // Avisos de reserva sobre a foto: cartãozinho claro, com o sinal no dourado.
  reservas:
    'pointer-events-none absolute right-5 top-[calc(4.5rem+38cqw)] sm:top-[calc(5rem+36cqw)] flex list-none flex-col items-end gap-2 p-0 sm:right-10 lg:right-6 lg:top-[19%] xl:right-8 lg:opacity-0 lg:transition-opacity lg:duration-700 lg:group-data-[aberto=true]:opacity-100 lg:group-data-[aberto=true]:delay-300',
  reserva:
    'flex items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-2 text-[0.8125rem] font-semibold text-[#16191C] shadow-[0_14px_30px_-12px_rgb(8_86_110/0.55)] backdrop-blur sm:text-sm max-sm:[&:nth-child(2)]:hidden sm:[&:nth-child(2)]:mr-6',
  reservaSinal:
    'size-2.5 shrink-0 rounded-full bg-[#E9A23B] shadow-[0_0_0_3px_rgb(233_162_59/0.25)]',
  // No desktop, o resto só aparece no painel aberto. Largura fixa: o texto não requebra enquanto o painel muda.
  detalhes:
    'grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:grid-rows-[0fr] lg:opacity-0 lg:group-data-[aberto=true]:grid-rows-[1fr] lg:group-data-[aberto=true]:opacity-100',
  detalhesMiolo:
    '-m-2 flex min-h-0 flex-col gap-4 overflow-hidden p-2 lg:w-[min(27rem,calc(40vw-4rem))]',
  // Estreita quando há cena no alto: não passa por cima da ponte.
  frase: cva('pt-5 font-display text-xl font-bold leading-tight sm:text-2xl', {
    variants: { comCena: { true: 'lg:max-w-[20rem]' } },
  }),
  projetoDescricao: cva('text-base leading-relaxed sm:text-lg', {
    variants: {
      comPontos: { true: 'lg:text-base lg:leading-normal' },
      tema: {
        onda: 'text-neblina',
        arte: 'text-neblina',
        laranja: 'text-abismo/85',
        borai: 'font-normal text-[#3B4147]',
        qiao: 'text-[#ffe3dc]',
      },
    },
  }),
  pontos:
    'm-0 flex flex-col gap-2 text-base leading-snug lg:gap-1.5 lg:text-sm',
  ponto: 'grid grid-cols-[5.25rem_1fr] gap-3 lg:grid-cols-[4.5rem_1fr]',
  pontoNome: 'font-bold',
  // Com a lista do que o produto faz, as etiquetas só cabem no desktop de tela alta.
  etiquetas: cva('flex list-none flex-wrap gap-2 p-0', {
    variants: {
      comPontos: { true: 'lg:hidden lg:[@media(min-height:56rem)]:flex' },
    },
  }),
  etiqueta: cva(
    'rounded-full border px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em]',
    {
      variants: {
        tema: {
          onda: 'border-espuma/25 text-espuma/90',
          arte: 'border-espuma/25 text-espuma/90',
          laranja: 'border-abismo/40 text-abismo',
          borai: 'border-[#0A6E8C]/45 bg-white/60 font-semibold text-[#08566E]',
          qiao: 'border-[#fff8ec]/50 text-[#fff8ec]',
        },
      },
    },
  ),
  link: cva(
    'mt-2 inline-flex min-h-12 items-center gap-3 self-start rounded-full px-7 text-base font-semibold transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.98]',
    {
      variants: {
        tema: {
          onda: 'bg-onda text-abismo focus-visible:outline-espuma',
          arte: 'bg-onda text-abismo focus-visible:outline-espuma',
          laranja: 'bg-abismo text-espuma focus-visible:outline-abismo',
          borai: 'bg-[#0A6E8C] text-white focus-visible:outline-[#0A6E8C]',
          qiao: 'bg-[#fff8ec] text-[#a80c15] focus-visible:outline-[#fff8ec]',
        },
      },
    },
  ),
  seta: cva('size-4', {
    variants: { externo: { true: '', false: 'rotate-45' } },
  }),
  // Sinal de "abrir" no canto do painel fechado; some quando ele abre.
  sinal: cva(
    'pointer-events-none absolute right-7 bottom-7 hidden size-11 place-items-center rounded-full border text-xl font-light transition-[opacity,rotate] duration-500 xl:grid lg:group-data-[aberto=true]:rotate-90 lg:group-data-[aberto=true]:opacity-0 xl:right-6 xl:bottom-12',
    {
      variants: {
        tema: {
          onda: 'border-espuma/30 text-espuma',
          arte: 'border-espuma/30 text-espuma',
          laranja: 'border-abismo/40 text-abismo',
          borai: 'border-[#0A6E8C]/35 text-[#0A6E8C]',
          qiao: 'border-[#fff8ec]/40 text-[#fff8ec]',
        },
      },
    },
  ),
  // A divisa é uma queda d'água: acompanha a fronteira quando um painel cresce.
  divisa: 'relative z-10 hidden w-0 shrink-0 lg:block',
  queda: 'queda-de-agua absolute inset-y-0 -left-9 w-[72px]',
}

export type TemaDoProjeto = keyof typeof tema

/** Posição no leque de cada tela; a do meio (2) fica para o vídeo. */
export const LUGARES_DAS_TELAS = [0, 1, 3, 4] as const

/** Sem vídeo, cinco telas: a terceira da lista fica no meio, por cima. */
export const LUGARES_SEM_VIDEO = [0, 1, 2, 3, 4] as const
