import { cva } from 'class-variance-authority'

const tema = { arte: '', laranja: '' }

export const projetosStyles = {
  raiz: 'relative bg-abismo pt-24 sm:pt-36',
  cabecalho:
    'mx-auto flex w-full max-w-[90rem] flex-col gap-4 px-5 pb-12 sm:px-10 sm:pb-16',
  selo: 'text-[0.6875rem] font-medium uppercase tracking-[0.28em] text-onda sm:text-sm',
  titulo:
    'font-display text-[clamp(2rem,6vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.02em] text-espuma [font-stretch:110%] text-balance',
  descricao: 'max-w-xl text-base leading-relaxed text-neblina sm:text-lg',
  // Tela dividida: lado a lado no desktop, uma metade sobre a outra no celular.
  divisao: 'relative flex flex-col lg:h-[min(88dvh,55rem)] lg:flex-row',
  // A metade sob o mouse (ou com foco) cresce e empurra a outra, como água.
  metade: cva(
    'group relative flex min-h-[max(78dvh,40rem)] flex-1 basis-0 [container-type:inline-size] lg:[container-type:size] flex-col justify-end overflow-hidden p-7 transition-[flex-grow] duration-700 ease-out sm:p-12 lg:min-h-0 lg:p-16 motion-safe:lg:hover:grow-[1.6] motion-safe:lg:focus-within:grow-[1.6]',
    {
      variants: {
        tema: {
          arte: 'bg-profundo text-espuma',
          laranja: 'bg-[#f4501c] text-abismo',
        },
      },
    },
  ),
  imagem:
    'absolute inset-0 size-full object-cover opacity-75 transition-[opacity,scale] duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-95',
  veu: 'absolute inset-0 bg-[linear-gradient(0deg,rgb(2_8_18/0.94)_0%,rgb(2_8_18/0.5)_46%,rgb(2_8_18/0.12)_100%)]',
  brilho:
    'absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_8%,rgb(244_239_233/0.34),transparent_70%)] transition-opacity duration-700 group-hover:opacity-60',
  conteudo: 'relative flex max-w-xl flex-col gap-5',
  tipo: cva(
    'text-[0.6875rem] font-medium uppercase tracking-[0.26em] sm:text-xs',
    { variants: { tema: { arte: 'text-onda', laranja: 'text-abismo/80' } } },
  ),
  nome: cva(
    'font-display text-[clamp(2.75rem,13vw,4.5rem)] lg:text-[clamp(2.75rem,4.6vw,5.25rem)] font-black uppercase leading-[0.86] tracking-[-0.03em] [font-stretch:118%]',
    { variants: { tema: { arte: '', laranja: 'text-white' } } },
  ),
  frase: 'font-display text-xl font-bold leading-tight sm:text-2xl',
  projetoDescricao: cva('text-base leading-relaxed sm:text-lg', {
    variants: { tema: { arte: 'text-neblina', laranja: 'text-abismo/85' } },
  }),
  etiquetas: 'flex list-none flex-wrap gap-2 p-0',
  etiqueta: cva(
    'rounded-full border px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em]',
    {
      variants: {
        tema: {
          arte: 'border-espuma/25 text-espuma/90',
          laranja: 'border-abismo/40 text-abismo',
        },
      },
    },
  ),
  link: cva(
    'mt-2 inline-flex min-h-12 items-center gap-3 self-start rounded-full px-7 text-base font-semibold transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.98]',
    {
      variants: {
        tema: {
          arte: 'bg-onda text-abismo focus-visible:outline-espuma',
          laranja: 'bg-abismo text-espuma focus-visible:outline-abismo',
        },
      },
    },
  ),
  seta: 'size-4',
  // Leque de celulares no canto: fechado em repouso, abre quando a metade ganha o mouse.
  cenario: 'pointer-events-none absolute inset-0 overflow-hidden',
  reticula:
    'absolute -left-[6%] top-[14%] aspect-square w-[52%] rounded-full bg-[radial-gradient(rgb(2_8_18/0.2)_1.5px,transparent_1.9px)] [background-size:11px_11px] [mask-image:radial-gradient(closest-side,black,transparent)]',
  // O tamanho segue a metade (unidades de contêiner, medidas sem o padding): cresce quando ela é larga,
  // encolhe quando ela aperta. O mouse sobre os aparelhos abre o leque.
  leque:
    'group/leque pointer-events-auto absolute top-[4%] aspect-[1.2/1] h-[68cqw] max-lg:left-1/2 max-lg:-translate-x-1/2 lg:right-[6%] lg:h-[clamp(34cqh,calc(110cqw-36rem),60cqh)]',
  // O eixo fica abaixo do aparelho: girar cada um abre o leque em arco.
  celular: cva(
    'absolute bottom-0 left-1/2 aspect-[610/1356] h-[82%] origin-[50%_135%] -translate-x-1/2 overflow-hidden rounded-[clamp(0.8rem,1.5vw,1.5rem)] border-[3px] border-abismo bg-abismo shadow-[0_24px_50px_rgb(2_8_18/0.45)] transition-[rotate] duration-700 ease-out',
    {
      variants: {
        lugar: {
          0: 'z-10 -rotate-[24deg] lg:-rotate-[12deg] motion-safe:lg:group-hover/leque:-rotate-[28deg]',
          1: 'z-20 -rotate-[12deg] lg:-rotate-[6deg] motion-safe:lg:group-hover/leque:-rotate-[14deg]',
          2: 'z-30 rotate-0',
          3: 'z-20 rotate-[12deg] lg:rotate-[6deg] motion-safe:lg:group-hover/leque:rotate-[14deg]',
          4: 'z-10 rotate-[24deg] lg:rotate-[12deg] motion-safe:lg:group-hover/leque:rotate-[28deg]',
        },
      },
    },
  ),
  celularMidia: 'block size-full object-cover',
  // A divisa é uma queda d'água: acompanha a fronteira quando uma metade cresce.
  divisa: 'relative z-10 hidden w-0 shrink-0 lg:block',
  queda: 'queda-de-agua absolute inset-y-0 -left-9 w-[72px]',
  extra:
    'mx-auto flex w-full max-w-[90rem] flex-wrap items-baseline gap-x-4 gap-y-2 px-5 py-9 text-base text-neblina sm:px-10 sm:text-lg',
  extraNome:
    'font-display text-xl font-black uppercase text-espuma [font-stretch:112%] sm:text-2xl',
}

export type TemaDoProjeto = keyof typeof tema

/** Posição no leque de cada tela; a do meio (2) fica para o vídeo. */
export const LUGARES_DAS_TELAS = [0, 1, 3, 4] as const
