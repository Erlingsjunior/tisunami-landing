import { cva } from 'class-variance-authority'
import { painelStyles } from '@/components/Painel/Painel.styles'

// Fora: o mesmo cartão do painel (vidro escuro sobre o mar, botão cheio de
// água). Dentro: um aplicativo em tela cheia, com abas compactas no alto e a
// opção escolhida ocupando todo o resto da janela.
export const areaDoTimeStyles = {
  ...painelStyles,
  dentro:
    'flex min-h-0 w-full flex-1 flex-col gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500',
  barra:
    'flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl border border-onda/20 bg-abismo/70 px-4 py-2.5 backdrop-blur-xl',
  ola: 'flex items-baseline gap-3',
  olaSelo:
    'text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-onda max-sm:hidden',
  olaNome:
    'font-display text-lg font-black uppercase leading-none text-espuma [font-stretch:110%]',
  abas: 'min-w-0 max-w-full overflow-x-auto [scrollbar-width:none]',
  // Abas compactas e cheias de água; a escolhida brilha.
  aba: cva(
    'inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide transition-[background-color,border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espuma sm:text-[0.8125rem]',
    {
      variants: {
        ativa: {
          true: 'border-onda bg-onda text-abismo shadow-[0_0_28px_rgb(47_240_222/0.45)]',
          false:
            'border-onda/35 bg-onda/[0.14] text-espuma hover:border-onda hover:bg-onda/25',
        },
      },
    },
  ),
  abaIcone: 'size-4 shrink-0',
  // Cada troca de aba entra subindo de leve (a chave do painel muda).
  palco:
    'relative flex min-h-0 flex-1 gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500',
  // A coluna de conversas troca de lado (esquerda ou direita) com um toque.
  coluna: cva(
    'flex w-64 shrink-0 flex-col overflow-hidden border transition-colors duration-300 max-lg:absolute max-lg:inset-y-0 max-lg:z-10 max-lg:w-[min(80vw,18rem)] max-lg:shadow-[0_0_60px_rgb(0_0_0/0.8)]',
    {
      variants: {
        lado: {
          esquerda: 'order-first max-lg:left-0',
          direita: 'order-last max-lg:right-0',
        },
        aberta: { true: '', false: 'max-lg:hidden' },
        // Maia: o jeito dos apps da Microsoft (Segoe, cinzas e azul), claro ou escuro como o chat
        visual: {
          vidro: 'rounded-2xl border-onda/20 bg-abismo/70 backdrop-blur-xl',
          fluentEscuro:
            "rounded-lg border-[#3D3D3D] bg-[#292929] font-['Segoe_UI',system-ui,sans-serif]",
          fluentClaro:
            "rounded-lg border-[#E0E0E0] bg-[#FAFAFA] font-['Segoe_UI',system-ui,sans-serif]",
        },
      },
    },
  ),
  colunaTopo: cva(
    'flex items-center justify-between gap-2 border-b px-3 py-2.5',
    {
      variants: {
        visual: {
          vidro: 'border-espuma/10',
          fluentEscuro: 'border-[#3D3D3D]',
          fluentClaro: 'border-[#E0E0E0]',
        },
      },
    },
  ),
  colunaTitulo: cva('text-[0.6875rem] font-semibold uppercase', {
    variants: {
      visual: {
        vidro: 'tracking-[0.2em] text-neblina',
        fluentEscuro: 'tracking-[0.08em] text-[#D6D6D6]',
        fluentClaro: 'tracking-[0.08em] text-[#424242]',
      },
    },
  }),
  colunaBotoes: 'flex items-center gap-1',
  icone: cva(
    'inline-flex size-8 cursor-pointer items-center justify-center transition-colors duration-300 focus-visible:outline-2',
    {
      variants: {
        visual: {
          vidro:
            'rounded-full text-neblina hover:bg-espuma/10 hover:text-onda focus-visible:outline-onda',
          fluentEscuro:
            'rounded-md text-[#D6D6D6] hover:bg-[#3D3D3D] focus-visible:outline-[#77B7F7]',
          fluentClaro:
            'rounded-md text-[#424242] hover:bg-[#F0F0F0] focus-visible:outline-[#0F6CBD]',
        },
      },
    },
  ),
  nova: 'mx-3 mt-3 flex [&>*]:w-full',
  novaFluent:
    'inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#0F6CBD] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#115EA3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#77B7F7]',
  lista:
    'mt-2 flex min-h-0 flex-1 list-none flex-col gap-0.5 overflow-y-auto p-2',
  item: cva(
    'flex w-full cursor-pointer flex-col items-start gap-0.5 px-3 py-2 text-left transition-colors duration-200 focus-visible:outline-2',
    {
      variants: {
        atual: { true: '', false: '' },
        visual: {
          vidro: 'rounded-xl focus-visible:outline-onda',
          fluentEscuro:
            'rounded-md border-l-[3px] focus-visible:outline-[#77B7F7]',
          fluentClaro:
            'rounded-md border-l-[3px] focus-visible:outline-[#0F6CBD]',
        },
      },
      compoundVariants: [
        { visual: 'vidro', atual: true, class: 'bg-onda/20 text-espuma' },
        {
          visual: 'vidro',
          atual: false,
          class: 'text-neblina hover:bg-espuma/[0.07] hover:text-espuma',
        },
        {
          visual: 'fluentEscuro',
          atual: true,
          class: 'border-[#479EF5] bg-[#3D3D3D] text-white',
        },
        {
          visual: 'fluentEscuro',
          atual: false,
          class: 'border-transparent text-[#D6D6D6] hover:bg-[#333333]',
        },
        {
          visual: 'fluentClaro',
          atual: true,
          class: 'border-[#0F6CBD] bg-[#EBF3FC] text-[#242424]',
        },
        {
          visual: 'fluentClaro',
          atual: false,
          class: 'border-transparent text-[#424242] hover:bg-[#F0F0F0]',
        },
      ],
    },
  ),
  itemTitulo: 'line-clamp-2 text-sm leading-snug',
  itemQuando: cva('text-[0.6875rem]', {
    variants: {
      visual: {
        vidro: 'text-neblina/80',
        fluentEscuro: 'text-[#ADADAD]',
        fluentClaro: 'text-[#616161]',
      },
    },
  }),
  vazio: cva('px-4 py-3 text-xs leading-relaxed', {
    variants: {
      visual: {
        vidro: 'text-neblina',
        fluentEscuro: 'text-[#ADADAD]',
        fluentClaro: 'text-[#616161]',
      },
    },
  }),
  janela: 'relative flex min-h-0 min-w-0 flex-1',
  mostrarConversas:
    'absolute top-2 z-[5] inline-flex items-center gap-1.5 rounded-full border border-onda/40 bg-abismo/80 px-3 py-1.5 text-xs font-semibold text-onda backdrop-blur-md lg:hidden',
  // Vidro: translúcido e embaçando o mar por trás, como o balão da Marina no site.
  moldura: cva(
    'flex min-h-0 w-full flex-1 overflow-hidden border shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]',
    {
      variants: {
        visual: {
          vidro:
            'rounded-2xl border-espuma/15 bg-espuma/[0.06] backdrop-blur-xl',
          fluentEscuro: 'rounded-lg border-[#3D3D3D]',
          fluentClaro: 'rounded-lg border-[#E0E0E0]',
        },
      },
    },
  ),
  frame: 'block h-full w-full border-0 bg-transparent',
  espera:
    'flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center text-sm text-neblina',
  esperaTitulo: 'text-base font-semibold text-espuma',
  cartao:
    'flex min-h-0 w-full flex-1 flex-col items-center gap-3 overflow-y-auto rounded-2xl border border-onda/15 bg-abismo/60 p-4 backdrop-blur-xl',
  cartaoTexto: 'flex items-center gap-2 text-sm text-neblina',
  cartaoPalco: 'flex w-full max-w-3xl flex-1 items-center justify-center py-2',
  rolagem:
    'min-h-0 w-full flex-1 overflow-y-auto rounded-2xl border border-onda/15 bg-abismo/70 backdrop-blur-xl',
}
