import { cva } from 'class-variance-authority'

// O mesmo vidro dos cartões de pacote. Na tela larga, duas colunas: à
// esquerda as escolhas, à direita a conta (que acompanha a rolagem).
export const montadorDePacoteStyles = {
  raiz: 'cartao-vivo flex scroll-mt-48 flex-col gap-8 rounded-[1.75rem] border border-onda/40 bg-corrente/15 p-5 shadow-[0_0_40px_rgb(47_240_222/0.1)] sm:p-8 lg:p-10',
  cabecalho: 'flex max-w-3xl flex-col gap-3',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(1.75rem,4.5vw,3rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'text-base leading-relaxed text-neblina sm:text-lg',
  corpo:
    'grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,24rem)] lg:items-start',
  escolhas: 'flex min-w-0 flex-col gap-8',
  grupo: 'flex min-w-0 flex-col gap-4',
  rotulo: 'text-sm font-semibold uppercase tracking-[0.18em] text-onda',
  // Tipos de negócio: pílulas que quebram linha (nunca vazam para o lado).
  tipos: 'flex flex-wrap gap-2.5',
  // Escolhido: cheio de água; os outros, vidro escuro legível.
  tipo: cva(
    'group/pilula relative isolate inline-flex min-h-11 cursor-pointer items-center justify-center overflow-hidden rounded-full border px-5 text-sm font-semibold transition-[border-color,color,box-shadow] duration-300 [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda sm:text-base',
    {
      variants: {
        ativo: {
          true: 'border-espuma/30 text-white [text-shadow:0_1px_2px_rgb(2_8_18/0.95),0_0_12px_rgb(2_8_18/0.8)] shadow-[0_0_0_1px_rgb(47_240_222/0.3),0_10px_30px_-12px_rgb(47_240_222/0.6)]',
          false:
            'border-espuma/15 bg-profundo/70 text-espuma/90 hover:border-onda/50 hover:text-espuma',
        },
      },
    },
  ),
  tipoTexto: 'relative',
  // A base: sempre ligada, numa faixa cheia.
  base: 'flex flex-col gap-3 rounded-[1.25rem] border border-onda/40 bg-corrente/25 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6',
  baseNome:
    'font-display text-xl font-extrabold uppercase text-espuma [font-stretch:110%]',
  baseFixa: 'text-xs font-semibold uppercase tracking-[0.18em] text-onda',
  baseItens:
    'mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-neblina',
  baseItem:
    "relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rounded-full before:bg-onda before:content-['']",
  basePreco:
    'font-display text-3xl font-black text-espuma [font-stretch:108%] sm:text-4xl',
  // Peças: 1 coluna no celular, 2 da tela pequena para cima (8 peças = sem buraco).
  pecas: 'grid grid-cols-1 gap-3 sm:grid-cols-2',
  peca: cva(
    'flex min-h-20 min-w-0 cursor-pointer items-center gap-4 rounded-[1.25rem] border p-4 text-left transition-[border-color,background-color,box-shadow] duration-300 [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda',
    {
      variants: {
        ligada: {
          true: 'border-onda bg-corrente/35 shadow-[0_0_28px_rgb(47_240_222/0.18)]',
          false: 'border-espuma/12 bg-profundo/60 hover:border-onda/50',
        },
      },
    },
  ),
  pecaMarca: cva(
    'flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
    {
      variants: {
        ligada: {
          true: 'border-onda bg-onda text-abismo',
          false: 'border-espuma/30 text-espuma/80',
        },
      },
    },
  ),
  pecaIcone: 'size-4',
  pecaTexto: 'flex min-w-0 flex-1 flex-col gap-0.5',
  pecaNome: 'font-semibold leading-tight text-espuma',
  pecaDescricao: 'text-sm leading-snug text-neblina',
  pecaPreco: 'shrink-0 whitespace-nowrap font-semibold text-onda',
  // A chave "Estou no Boraí".
  chave:
    'flex cursor-pointer items-center gap-4 rounded-[1.25rem] border border-onda/40 bg-profundo/70 p-4 text-left [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-onda sm:p-5',
  trilho: cva(
    'group/pilula relative isolate flex h-8 w-14 shrink-0 items-center overflow-hidden rounded-full border p-1 transition-colors duration-300',
    {
      variants: {
        ligada: {
          true: 'justify-end border-espuma/30',
          false: 'justify-start border-espuma/25 bg-abismo',
        },
      },
    },
  ),
  bolinha:
    'relative size-6 rounded-full bg-espuma shadow-[0_2px_6px_rgb(2_8_18/0.6)]',
  chaveTexto: 'flex min-w-0 flex-col gap-0.5',
  chaveRotulo: 'font-semibold text-espuma',
  chaveApoio: 'text-sm text-onda',
  chaveLigada: 'text-sm leading-relaxed text-espuma',
  // A conta: fica à vista enquanto a pessoa escolhe (tela larga).
  conta:
    'flex flex-col gap-5 rounded-[1.5rem] border border-onda/40 bg-abismo/80 p-6 shadow-[0_0_40px_rgb(47_240_222/0.12)] lg:sticky lg:top-48',
  contaRotulo: 'text-sm font-semibold uppercase tracking-[0.18em] text-onda',
  total: 'flex flex-wrap items-baseline gap-x-2',
  totalValor:
    'font-display text-5xl font-black text-espuma [font-stretch:108%] tabular-nums',
  periodo: 'text-base text-neblina',
  linhas: 'flex flex-col gap-1.5 text-sm text-neblina',
  linha: 'flex justify-between gap-3',
  riscado: 'line-through decoration-onda/70',
  menos: 'font-semibold text-onda',
  dentro: 'flex flex-col gap-2 border-t border-espuma/10 pt-4',
  dentroTitulo:
    'text-xs font-semibold uppercase tracking-[0.18em] text-neblina',
  dentroItens:
    'flex list-none flex-col gap-1.5 p-0 text-[0.9375rem] text-espuma',
  dentroItem: 'flex justify-between gap-3',
  dentroPreco: 'shrink-0 whitespace-nowrap text-neblina',
  acao: 'flex [&>*]:w-full',
}
